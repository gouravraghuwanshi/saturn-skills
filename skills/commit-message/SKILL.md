---
name: commit-message
description: Write a clear git commit message from the staged (or all) changes and commit. Use when the user asks to commit, or asks for a commit message.
version: 1.0.0
---

# Commit message

1. Look at what's changing: `git status --short` and `git diff --staged` (if nothing is staged, `git diff`).
   Don't stage or commit anything the user didn't mean to include; ask if unsure.
2. Write the message:
   - First line: what the change does, in the imperative, under 60 characters ("Add dark mode toggle").
   - Blank line, then 1–4 lines on *why*, if it isn't obvious from the first line.
   - Follow the repo's own style if `git log --oneline -10` shows one (e.g. `feat: …` prefixes).
3. Show the message, then commit with `git commit -m "<first line>" -m "<body>"` only when the user asked you to commit.
4. Never push unless asked.
