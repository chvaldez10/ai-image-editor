---
name: verify-image-generator
description: Verify an AI Image Generator patch before handoff or diagnose a failing repository check. Use for code, route, dependency, or build changes that need evidence.
---

# Verify AI Image Generator

Read the root `AGENTS.md` and inspect the intended change and diff.

1. Run `pnpm lint` and `pnpm exec next typegen`. Run `pnpm exec tsc --noEmit` after type generation completes. Type generation gives fresh checkouts the route types used by the App Router.
2. Run `pnpm build` for code changes that affect the application or its build. The existing Inter font loader downloads the font during a production build. If that fetch fails, distinguish the network failure from an application build error.
3. For a UI change, open the affected route in a browser. Check the changed interaction and verify keyboard focus or narrow layouts where relevant. Consult `docs/engineering-notes.md` for landing-page animation checks.
4. For an authorization change, exercise the protected operation directly with and without a permitted identity. Use local fixtures or a development environment authorized by the user.
5. Report the observed result of each relevant check and any remaining gap. For a failure, give the first actionable error and the command that produced it.
