# Tooling and Skills

## RTK

- Prefix every external program with `rtk`, including commands inside loops, pipelines, command substitutions and `&&` chains.
- Shell builtins such as `cd`, `echo`, `printf` and `test` do not need the prefix.
- Use `rtk bypass <command>` only when filtered output is empty despite expected output, contradicts the exit code or is garbled.
- The hook in `.claude/hooks/require-rtk.mjs` enforces this rule for Claude Code.
- For a heredoc commit message, use `-m "$(rtk cat <<'EOF' ... EOF)"`.

RTK output is condensed but complete. Batch related commands into one tool call. If output is truncated, follow the recovery path printed by RTK.

Optional large-file helpers:

- `rtk bulk-read --question "..." <paths...>`
- `rtk code-write --spec "..." --reference <file> --target <file>`

## Dev servers

`.claude/launch.json` defines `website` (`pnpm dev`, port 4321, renders releases from the GitHub API), `website-wrangler` (`pnpm wrangler dev`, port 8787, serves the last `pnpm build`) and `storybook` (`pnpm storybook`, port 6006). Start them with the preview tools, not with a shell command.

## Skills

- Before task work, read each explicitly named skill and each configured skill whose description directly matches the task.
- Use the Matt Pocock workflow in `workflow.md` for feature planning, tickets, TDD and architecture review.
- UI skill requirements are listed in `ui-design.md`.
