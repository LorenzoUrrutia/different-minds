#!/usr/bin/env python3
"""PreToolUse hook: block curl or wget commands that set a browser identity.

Blocks -A / --user-agent (curl), -U / --user-agent (wget), and a User-Agent
header passed with -H / --header. Plain requests pass.

Exit 0 lets the command run. Exit 2 blocks it and shows stderr to Claude.
"""
import json
import os
import re
import shlex
import sys

MESSAGE = "Blocked: don't disguise requests as a browser. Use the browser tools or ask Lorenzo."
SEPARATORS = {";", "&&", "||", "|", "&", "(", ")", "\n"}
# Words that can come before the program name in a simple command.
WRAPPERS = ("command", "sudo", "env", "exec", "time", "nohup", "do", "then", "else", "!", "{", "if", "while", "until")
SHELLS = ("bash", "sh", "zsh", "dash")
# Short options that take a value (the rest of a combined cluster is the value).
CURL_VALUE = set("bcCdDeEFHKmoPQrtTuwxXyYz")
WGET_VALUE = set("aoOADIXRetTwQlPBYi")


def segments(command):
    """Split a shell command into word lists, one per simple command."""
    lexer = shlex.shlex(command, posix=True, punctuation_chars=";&|()\n")
    lexer.whitespace = " \t\r"  # newlines separate commands
    lexer.whitespace_split = True
    lexer.commenters = ""
    current = []
    for token in lexer:
        if token in SEPARATORS or set(token) <= set(";&|()\n"):
            if current:
                yield current
            current = []
        else:
            current.append(token)
    if current:
        yield current


def program(word):
    return os.path.basename(word)


def sets_user_agent(words):
    """True if this curl or wget call sets a user agent."""
    # Skip leading env assignments and wrappers such as `command` or `sudo`.
    i = 0
    while i < len(words) and (re.match(r"^\w+=", words[i]) or words[i] in WRAPPERS):
        i += 1
    if i >= len(words):
        return False
    prog = program(words[i])
    if prog not in ("curl", "wget"):
        return False
    args = words[i + 1:]
    header_flags = ("-H", "--header")
    for n, arg in enumerate(args):
        nxt = args[n + 1] if n + 1 < len(args) else ""
        low = arg.lower()
        if low.startswith("--user-agent"):
            return True
        if arg in header_flags and "user-agent" in nxt.lower():
            return True
        if low.startswith("--header=") and "user-agent" in low:
            return True
        if arg.startswith("-H") and len(arg) > 2 and "user-agent" in low:
            return True
        # Short options, possibly combined (curl -sSA ..., wget -qU ...).
        if arg.startswith("-") and not arg.startswith("--") and len(arg) > 1:
            flag = "A" if prog == "curl" else "U"
            # Letters after an option that takes a value are that value
            # (curl -XPATCH, wget -Ofile), so stop there.
            takes_value = CURL_VALUE if prog == "curl" else WGET_VALUE
            for letter in arg[1:]:
                if letter == flag:
                    return True
                if letter in takes_value:
                    break
    return False


def main():
    try:
        data = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return 0

    command = (data.get("tool_input") or {}).get("command", "")
    if blocked(command):
        print(MESSAGE, file=sys.stderr)
        return 2
    return 0


def blocked(command, depth=0):
    if depth > 3 or not re.search(r"\b(curl|wget)\b", command):
        return False
    try:
        parts = list(segments(command))
    except ValueError:
        # Unbalanced quotes: fall back to a plain text check.
        return bool(re.search(r"\b(curl|wget)\b.*(\s-\w*[AU]\b|--user-agent|user-agent:)", command, re.I | re.S))

    for words in parts:
        if sets_user_agent(words):
            return True
        # Commands passed as a string: bash -c "...", sh -c '...', eval "...".
        prog = program(words[0])
        if prog in SHELLS and "-c" in words:
            i = words.index("-c")
            if i + 1 < len(words) and blocked(words[i + 1], depth + 1):
                return True
        if prog == "eval" and blocked(" ".join(words[1:]), depth + 1):
            return True
    return False


if __name__ == "__main__":
    sys.exit(main())
