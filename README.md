# Saturn Skills

Skills you can install from the **Skill Store** in [Saturn Agent](https://github.com/gouravraghuwanshi/saturn-agent)
(Extensions → Skills). A skill is a folder with a `SKILL.md`: Saturn sees only its one-line description until a
task needs it, then reads the rest. So a skill costs almost nothing until it's used.

## Add a skill

1. Make a folder `skills/<name>/` (lowercase, dashes: `commit-message`).
2. Put a `SKILL.md` in it:

   ```markdown
   ---
   name: commit-message
   description: Write a clear git commit message from the staged changes. Use when the user asks to commit or for a commit message.
   version: 1.0.0
   ---

   Steps, commands and gotchas, written for the agent.
   ```

   `description` decides when Saturn uses the skill: say what it does and when to use it.
   Extra files (scripts, templates) can sit next to `SKILL.md`; they're installed with it.
3. Push to `main`. A GitHub Action rebuilds `index.json`, which is what the Skill Store reads.
   Bump `version` when you change a skill, so phones that have it see an update.

Keep skills free of personal details (names, emails, keys, private paths).
