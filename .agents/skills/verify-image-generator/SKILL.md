---
name: verify-image-generator
description: Verify an AI Image Generator patch or diagnose a failed repository check. Use after application, authorization, dependency, or CI changes and for explicit verification requests.
---

# Verify AI Image Generator

Review the diff and match checks to its scope. See the commands under
[Quality checks](../../../README.md#quality-checks). Generate Next.js route
types before TypeScript. Run the production build for changes that can affect
the build. Distinguish an Inter font download failure from a compile error.

- UI or routes. Start Next.js with `pnpm dev:next` for a local browser check.
  Exercise the changed flow and affected controls. Check keyboard access,
  visible focus and narrow layout where relevant. Use the
  [animation notes](../../../docs/engineering-notes.md#landing-page-animation--2026-12-08)
  if scroll motion is involved.
- Authorization. Exercise the protected operation with the authorized identity,
  another authenticated identity, and no identity. Use local fixtures or an
  authorized development deployment.
- CI or dependencies. Use the patch's lockfile with `--frozen-lockfile` when
  installing dependencies. For environment-sensitive builds, use a copy without
  `.env.local` or inherited service credentials.

Report which commands and interactions actually ran. For each failure or
skipped check, give the first actionable error or the concrete coverage gap.
