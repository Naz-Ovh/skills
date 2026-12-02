# Tracking

Keep each task's id, worker, session, round, and state in your own task list. That is all most runs need.

## Run folder

Some runs need files: CLI prompts and logs, worktrees, or the live board. Create the run folder the first time one of them is needed, **outside the project**, so the project gets only the code changes. Leave `.gitignore` and the repo's exclude file as they are.

Make it `orchestrator/<project name>-<date and time>` inside the user's app data folder:

- **Windows:** `%LOCALAPPDATA%`
- **macOS:** `~/Library/Application Support`
- **Linux:** `$XDG_STATE_HOME`, or `~/.local/state` if it is not set

If you cannot write there, use the OS temp folder. Tell the user the full path once, when you create it.

Before you create it, look in both places for earlier runs of this exact project, by folder name or the `project` in their status file. If one is unfinished, ask the user whether to continue it or start over. Delete finished runs, unless they still hold a worktree. Other projects' runs stay as they are.

## Live board

When the user asks to watch, or for a UI, at the start or in the middle of a run, turn on the board. It is ready-made:

1. Write `status.js` in the run folder, in the format below, from what you know so far.
2. Copy `board.html` from this skill's folder to the run folder as a file copy, so it arrives unchanged at no token cost.
3. Open it in the user's default browser, or give the full path if you cannot.

From then on, update `status.js` at every change: a worker starts or reports, a review starts or ends, a task is accepted or blocked. One write per moment. The board reads it every two seconds, with no server and nothing to install.

```js
window.ORCHESTRATOR = {
  "title": "Passkey login",
  "project": "/home/me/my-app",
  "state": "running",
  "updatedAt": "2026-12-02T10:04:00Z",
  "boss": { "model": "Opus", "doing": "Reviewing T1" },
  "tasks": [
    {
      "id": "T1", "title": "Add passkey table", "worker": "codex", "model": "flash",
      "state": "reviewing", "round": 1, "after": [], "session": "abc123",
      "startedAt": "2026-12-02T10:00:00Z", "endedAt": null, "note": "Migration written"
    }
  ],
  "events": [{ "at": "2026-12-02T10:04:00Z", "text": "T1 reported done" }]
};
```

- One assignment, with strict JSON after the `=`.
- Run `state`: `planning`, `running`, `done`, `partial`, or `failed`.
- Task `state`: `queued`, `working`, `reviewing`, `fixing`, `done`, `blocked`, or `failed`.
- `done` means **you accepted it**, not that the worker said so.
- Times are real UTC times. `note` and `doing` are one short line. Keep the last 30 events.
- It holds status only: secrets, code, and logs stay out.

If the browser cannot open the file, such as on a remote machine or with a sandboxed browser, serve only `board.html` and `status.js` on localhost and give the address. Stop that server when the run ends. The board shows when the status was last updated, so it always reflects real progress.

When the run ends, set the final state and leave the run folder, so the board stays readable. The next run in this project cleans it up.
