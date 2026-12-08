---
name: verify-image-generator
description: On explicit request, verify an AI Image Generator patch or diagnose a failed repository check.
---

# Verify AI Image Generator

Use the change boundaries from [AGENTS.md](../../../AGENTS.md#change-safety).
Review staged and unstaged hunks and new files against the starting worktree.
Account for deletions, replacements, and changed tests or gates. If the diff
contains an unintended change, keep any pre-existing edits while fixing it.

Run the final static checks in [Quality checks](../../../README.md#quality-checks).
Generate Next.js route types before TypeScript. Run a local build or other
runtime check when the user requests it.

For a requested runtime check, exercise the requested outcome and affected
existing behavior through their normal entry points. Establish a baseline
when the current behavior is unclear. For a bug fix, reproduce the failure
when feasible and use the same check after the fix. Reuse existing checks and
add a focused regression test when current coverage would miss the bug.

- UI or routes. Use `pnpm test:smoke` for requested homepage browser checks.
  For other routes, start Next.js with `pnpm dev:next` if needed. Exercise the
  changed flow and any affected controls, including keyboard access, visible
  focus, and narrow layout where relevant. Use the
  [animation notes](../../../docs/engineering-notes.md#landing-page-animation--2026-12-08)
  if scroll motion is involved.
- Authorization. Exercise the protected operation with the authorized identity,
  another authenticated identity, and no identity. Use local fixtures or an
  authorized development deployment.
- Data or API contracts. Exercise affected callers with existing inputs and
  stored data as well as the new case. Include changed error or retry paths
  where they could affect callers.
- Harness changes. Check edited configuration and skill metadata with an
  available validator. Trace the handoff from scope to review and
  verification against a realistic change. For gate changes, check the
  intended trigger or exercise changed commands in an isolated fixture.
- CI or dependencies. Use the patch's lockfile with `--frozen-lockfile` when
  installing dependencies. For a requested environment-sensitive build, use a
  copy without `.env.local` or inherited service credentials. Distinguish font
  download failures from compile errors.

If a check fails, investigate and fix regressions within scope. If attribution
is unclear, compare the same check with the appropriate baseline under
equivalent conditions where feasible. Keep the failure visible and preserve
the check's coverage. Report whether the result was introduced, pre-existing,
environment-related, or still undetermined, with the evidence.

Report which commands and interactions actually ran on the final change and
what they established. For each failed or skipped check, give the first
actionable error or the concrete coverage gap.
