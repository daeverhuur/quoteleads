# Codex Agent Guide

## When to Open an ExecPlan
- Any task expected to exceed 30 minutes of focused work.
- Whenever touching infrastructure (infra/**) or auth/billing logic.
- When coordinating across multiple packages or services (e.g., web + Supabase + CI).

## ExecPlan Format
1. **Summary** � the why, scope, and links to related tickets.
2. **Milestones** � ordered list of work chunks with owners and ETA.
3. **Decision Log** � append date, decision, and rationale.
4. **Validation** � pre-merge checks (tests, manual QA, observability).
5. **Follow-ups** � backlog items discovered during the plan.

Update the plan after each meaningful chunk of work. Prefer small, idempotent steps.

## Approval Modes
- Default: run commands in the workspace (
pm, tests, lint).
- Ask project maintainers before touching external infrastructure, rotating secrets, or modifying production CI.

## Commit & Review Rhythm
- Target commits every 60�90 minutes during active sessions.
- Ensure 
pm run check passes before requesting review.
- Reference plan IDs in commit messages:feat(web): add billing portal (Plan-123).

## Tooling Expectations
- Use 
pm run dev --workspace apps/web for local dev.
- 
pm run dev:all spawns the app server; run Supabase/Stripe listeners separately.
- Use 
pm run check before pushing.
- Prefer 
g for searches; avoid git reset --hard.

## Hand-off Checklist
- Update .agent/PLANS.md progress.
- Document validation in the plan file.
- Note open blockers or environment assumptions in the Decision Log.
