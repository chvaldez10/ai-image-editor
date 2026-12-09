# AI Image Generator

Next.js App Router, React, strict TypeScript 7, pnpm, Tailwind CSS 4, and shadcn/ui.
Clerk handles sign-in. Convex handles backend data. The current Convex client
uses `ConvexProvider`, so verify Clerk identity reaches the backend before
building on it.

## Change safety

Existing working behavior stays in place unless the user explicitly requests
a behavior change. A working addition is incomplete if it breaks an existing
flow.

- Before a meaningful edit, inspect Git status, staged and unstaged changes,
  and any relevant untracked files. Read the entry points and callers. Identify
  the requested outcome, behavior to preserve, affected files and dependencies,
  regression risks, and the checks that will cover them. A brief note is enough
  for routine changes.
- Prefer extending the current implementation. Preserve controls, links,
  caller contracts, compatibility with existing data, edge cases, and error
  handling. Trace the callers and purpose of unfamiliar code before deleting
  or replacing it.
- Keep edits within the request. Report unrelated findings and ask before
  expanding scope. Build on in-progress work. Ask about overlapping edits only
  when they conflict or materially affect the intended result.
- Preserve existing staged and untracked work. If committing is requested,
  stage only the intended paths or hunks. Use an isolated worktree when
  switching baselines or branches would disturb active work. Get authorization
  before discarding local work or rewriting shared history.

## Working in this repo

- Use repository code, assets, and local tooling for design and verification.
  External design tools and references require an explicit user request.
- Keep routes and tokens in `src/app`, reusable primitives in `src/components/ui`,
  and backend operations in `convex/`. Reuse existing code and stable framework
  APIs before adding a helper or dependency. Prefer Server Components and use
  client boundaries for state, events, and browser APIs.
- Validate external input and keep secrets server-side. Derive caller identity
  from trusted server auth and enforce ownership at the protected operation.
- Use Tailwind CSS 4 with the CSS-first configuration in `src/app/globals.css`.
  Prefer equivalent named utilities from Tailwind or imported stylesheets
  before using arbitrary values or properties. For example, use
  `motion-safe:repeat-2` from `tw-animate-css` for two animation iterations.
- For UI changes, follow the existing tokens and primitives. Check visible focus,
  keyboard interaction, narrow layouts, and affected links and controls.
- Use pnpm and update its lockfile when dependencies change. Follow the managed
  Next.js and Convex guidance below. Consult version-matched vendor docs when
  installed docs or types leave an API unclear.

## Review and verification

- Keep routine work direct. For substantial design decisions, compare the
  simplest viable options first. For high-risk or requested independent review,
  give `image_generator_reviewer` the bounded diff or commit range, expected
  changes, behavior to preserve, and any pre-existing edits. Keep review
  read-only. The main agent owns fixes and verifies acceptance and preservation
  in the final version. If delegating verification, give it a separate
  assignment. Give any parallel implementers non-overlapping file ownership.
- Finish local work with the static checks in [Quality checks](README.md#quality-checks).
  Run a local build, browser tests, or other runtime checks when the user
  requests them. Invoke `$verify-image-generator` only on explicit request.
  Inspect the final diff against the starting worktree for the requested
  outcome, preserved behavior, and any weakened tests or gates. Report what
  passed, failed, or remains unverified.
- For backend changes, use the relevant Convex skill and read the
  [Convex tooling notes](docs/engineering-notes.md#agent-tooling). Keep Clerk
  unless the task changes providers. Use local fixtures or an authorized
  development deployment for validation. Confirm the target before deployment
  commands and obtain explicit authorization for production changes or
  protected production data access.
- Read [engineering notes](docs/engineering-notes.md) when revisiting a decision.
  Record verified findings future work depends on. For Codex questions, use
  OpenAI Docs MCP or official documentation if the server is unavailable.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->
