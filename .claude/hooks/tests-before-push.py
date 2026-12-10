#!/usr/bin/env python3
"""PreToolUse hook: run npm test before any Bash command that contains "git push".

Exit 0 lets the command run. Exit 2 blocks it and shows stderr to Claude.
"""
import json
import os
import subprocess
import sys


def main():
    try:
        data = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return 0

    command = (data.get("tool_input") or {}).get("command", "")
    if "git push" not in command:
        return 0

    project_dir = (
        os.environ.get("CLAUDE_PROJECT_DIR")
        or data.get("cwd")
        or os.getcwd()
    )

    try:
        result = subprocess.run(
            ["npm", "test"],
            cwd=project_dir,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        failed = result.returncode != 0
    except OSError:
        failed = True

    if failed:
        print("Blocked: npm test is failing. Fix the tests before pushing.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
