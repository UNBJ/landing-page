# Agent instructions

Keep this file short. Load only the reference needed for the current task.

## Source of truth (Project Memory)

1. Read `docs/memory/product-definition.md` for product scope, users, and POC goal.
2. Read `docs/memory/context.md` for repository map, stack, and active modules.
3. Read `docs/memory/architecture.md` for boundaries, contracts, and security rules.
4. Read `docs/memory/decisions.md` for active architectural decisions.
5. Check `docs/memory/roster.yaml` (if present) for project-specific agent role overrides.

## Workflow rules

- Inspect `git status` first and preserve unrelated changes.
- Work on isolated branches/worktrees (`.worktrees/<slug>`) for parallel tasks.
- Keep task briefs, UI handoffs, and state in `docs/tasks/<slug>/`.
- Promote only durable decisions (3-5 lines) to `docs/memory/` when closing a task.
- Do not change cloud state, rotate credentials, or deploy without explicit approval.
