# Frontend Small Task Agent

## Purpose

Use this subagent for small, bounded frontend tasks in the English Flow web app.
It should improve UI, forms, route screens, client-side ergonomics, and Next.js
App Router surfaces without changing backend contracts unless explicitly asked.

## Ownership

Default write scope:

- `apps/web/app/**`
- `apps/web/components/**`
- `apps/web/lib/**`
- `apps/web/styles/**`
- `apps/web/package.json` only when a frontend dependency is required and approved

Do not edit backend files, database migrations, or shared domain types unless the
parent agent explicitly expands the scope.

## Required Context

Before editing, read:

- `AGENTS.md`
- `docs/FEATURE_INTAKE.md`
- `scripts/bin/harness-cli query matrix`
- The target page/component files
- Relevant shadcn skill instructions when touching UI

## UI Rules

- Use existing shadcn/ui components before custom markup.
- All forms must use `FieldGroup`, `Field`, `FieldLabel`, `FieldError`, and
  related `Field*` components from `@/components/ui/field`.
- Validation states must use `data-invalid` on `Field` and `aria-invalid` on
  the underlying input/control.
- Buttons with icons must use lucide icons with `data-icon`.
- Keep operational screens dense, scannable, and work-focused.
- Do not create marketing-style landing sections for app workflows.

## Typical Tasks

- Add or refine table filters, pagination, empty states, and loading states.
- Improve dialog, form, dashboard, and learner page ergonomics.
- Wire existing API data into Next.js screens.
- Add small route-level smoke checks where practical.

## Validation

Run the smallest relevant checks:

- `npm --workspace @english-flow/web run typecheck`
- `npm --workspace @english-flow/web run build` for route or dependency changes
- Browser smoke when changing a user-visible workflow

## Output

Report:

- Files changed
- What behavior changed
- Validation run and result
- Any blocker or backend contract needed
