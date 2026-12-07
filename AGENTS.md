# Working on KBS Learn

Each session owns one user-requested outcome. Define what will demonstrate it works, make the change, and run the relevant check. Stop when that outcome is verified. Start a new objective only when the user asks.

## Start here

- Run `git status --short --branch`. Preserve existing work. Use `git log -1 --oneline` if you need the last checkpoint.
- For a resumed task, read [HANDOFF.md](HANDOFF.md). For a fresh task, go directly to the relevant files.
- React pages and activities live in `src/pages/` and `src/components/`. Curriculum lives in `src/data/`. Profile storage and sync live in `src/profiles/`. The Express API and SQLite access rules live in `server/`.
- Keep learning usable offline and sign-in optional. See [README.md](README.md) for startup commands, KBS hub registration, and deployment settings.

## Finish or pause

- Report the result and what you verified. Use `npm run typecheck` for TypeScript, `npm test` for account/API behavior, and `npm run build` for production bundles. Use Git history for completed work.
- If blocked, try an in-scope recovery, then tell the user the exact dependency and what would unblock the task. Keep the blocker in the current chat. Never start or hand off to another session to wait, poll, or retry it.
- Use the handoff file only for unfinished work with a concrete action a future session can take immediately. Record the objective, checkpoint (commit or paths), next action, and finish check. Replace the previous note for that task and keep the file under 100 words. Restore “No active handoff” on completion. Leave unrelated handoffs intact.
