# Agent Instructions

Add project-specific agent instructions here.

<!-- HARNESS:BEGIN -->
## Harness

This repo uses Harness. Before work, read:

- `README.md`
- `docs/HARNESS.md`
- `docs/FEATURE_INTAKE.md`
- `docs/ARCHITECTURE.md`
- `docs/CONTEXT_RULES.md`
- `scripts/bin/harness-cli query matrix`

Use the Rust Harness CLI at `scripts/bin/harness-cli` as the main operational
tool.
<!-- HARNESS:END -->

## UI

- All app forms must use shadcn/ui form composition: `FieldGroup`, `Field`,
  `FieldLabel`, `FieldError`, and related `Field*` components from
  `@/components/ui/field`.
- Validation states must use `data-invalid` on `Field` and `aria-invalid` on
  the underlying input/control.
- Use existing shadcn/ui components before custom form markup. Avoid raw
  separator/layout blocks inside forms when a `Field*` component covers the
  case.
