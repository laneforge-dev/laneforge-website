# Workflow and Git

## Feature workflow

Use this sequence for every substantial page, section or architecture change in both Codex and Claude:

1. `/grill-me`: resolve the design tree with the user.
2. `/to-spec`: synthesize the approved decisions and publish the spec to GitHub Issues.
3. `/to-tickets`: split the spec into approved tracer-bullet tickets with blocking edges.
4. `/tdd`: implement each unblocked ticket through red, green and refactor.
5. `/improve-codebase-architecture`: survey the completed change for deeper-module opportunities before closeout.

Stop after each user-invoked stage, report its artifact and tell the user the exact next command. Do not silently skip a stage. Small fixes and copy edits may use a shorter flow only with explicit user approval.

## Before editing

- State the intended deliverable in one sentence.
- Inspect the current implementation and read every file before changing it.
- Before modifying a component, layout or helper, find every page that uses it.
- Build only what the user requested. Call out optional extras separately.

## While working

- Stop and check with the user after 10 minutes without an edit.
- Stop after the same approach fails twice; do not retry it a third time.
- Do not add code comments.
- Update documentation only within the approved scope.
- For visible changes, preview the page in the browser pane and share a screenshot.

## Git

- Preserve unrelated user changes in a dirty worktree.
- Commit or push only when explicitly requested.
- A push to `main` deploys to production; say so before pushing.
- Before pushing, confirm every other session working in this repository is idle.
- Never rewrite or discard user history without explicit approval.
