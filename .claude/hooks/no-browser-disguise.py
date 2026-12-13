#!/usr/bin/env python3
"""PreToolUse hook: block curl or wget commands that set a browser identity.

Conservative on purpose: a command that mentions curl or wget is blocked if
- it mentions a user agent anywhere (user-agent, user_agent, useragent,
  an abbreviated --user-a... option), or curl/wget config (.curlrc, .wgetrc,
  CURL_HOME, WGETRC), or
- a curl call uses -A, -K/--config or a header from a file (-H @file), or
- a wget call uses -U, -e/--execute or --config.
Words that are themselves commands (bash -c '...', eval, xargs, find -exec)
are checked the same way. Plain requests pass.

Exit 0 lets the command run. Exit 2 blocks it and shows stderr to Claude.
"""
import json
import os
import re
import shlex
import sys

MESSAGE = "Blocked: don't disguise requests as a browser. Use the browser tools or ask Lorenzo."
PUNCT = ";&|()\n`"
TOOL = re.compile(r"\b(curl|wget)\b")
RAW_SIGNS = re.compile(
    r"user[-_ ]?agent|--user-a|\.curlrc|\.wgetrc|CURL_HOME|WGETRC",
    re.IGNORECASE,
)
# Short options that take a value (the rest of a combined cluster is the value).
CURL_VALUE = set("bcCdDeEFHKmoPQrtTuwxXyYz")
WGET_VALUE = set("aoOADIXRetTwQlPBYi")


def segments(command):
    """Split a shell command into word lists, one per simple command."""
    lexer = shlex.shlex(command, posix=True, punctuation_chars=PUNCT)
    lexer.whitespace = " \t\r"  # newlines separate commands
    lexer.whitespace_split = True
    lexer.commenters = ""
    current = []
    for token in lexer:
        if set(token) <= set(PUNCT):
            if current:
                yield current
            current = []
        else:
            current.append(token)
    if current:
        yield current


def bad_options(prog, args):
    """True if curl/wget options set a user agent or read one from elsewhere."""
    flags = {"curl": "AK", "wget": "Ue"}[prog]
    takes_value = CURL_VALUE if prog == "curl" else WGET_VALUE
    for n, arg in enumerate(args):
        nxt = args[n + 1] if n + 1 < len(args) else ""
        low = arg.lower()
        if prog == "curl" and (low.startswith("--config") or low.startswith("--header=@")):
            return True
        if prog == "curl" and arg in ("-H", "--header") and nxt.startswith("@"):
            return True
        if prog == "curl" and arg.startswith("-H@"):
            return True
        if prog == "wget" and (low.startswith("--execute") or low.startswith("--config")):
            return True
        if arg.startswith("-") and not arg.startswith("--") and len(arg) > 1:
            # Letters after an option that takes a value are that value
            # (curl -XPATCH, wget -Ofile), so stop there.
            for letter in arg[1:]:
                if letter in flags:
                    return True
                if letter in takes_value:
                    break
    return False


def blocked(command, depth=0):
    if depth > 4 or not TOOL.search(command):
        return False
    if RAW_SIGNS.search(command):
        return True
    try:
        parts = list(segments(command))
    except ValueError:
        # Unbalanced quotes: block if any option-like word follows curl/wget.
        return bool(re.search(r"\b(curl|wget)\b.*\s-", command, re.S))

    for words in parts:
        # curl or wget anywhere in the command (covers sudo, timeout 10,
        # xargs, find -exec, env, and so on).
        for i, word in enumerate(words):
            prog = os.path.basename(word)
            if prog in ("curl", "wget") and bad_options(prog, words[i + 1:]):
                return True
        # Words that are commands themselves: bash -lc '...', eval '...'.
        for word in words:
            if TOOL.search(word) and re.search(r"\s", word) and blocked(word, depth + 1):
                return True
        if os.path.basename(words[0]) == "eval" and blocked(" ".join(words[1:]), depth + 1):
            return True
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


if __name__ == "__main__":
    sys.exit(main())
