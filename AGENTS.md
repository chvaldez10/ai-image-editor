# AI Image Generator

Next.js App Router, React, strict TypeScript, pnpm, Tailwind, and shadcn/ui.
Clerk handles sign-in. Convex handles backend data. The current Convex client
uses `ConvexProvider`, so verify Clerk identity reaches the backend before
building on it.

## Working in this repo

- Inspect the working tree and read affected code before editing. Build on
  in-progress work and ask only when edits conflict or intent materially affects
  the result. Keep existing behavior, controls, and links unless the task changes them.
- Keep routes and tokens in `src/app`, reusable primitives in `src/components/ui`,
  and backend operations in `convex/`. Reuse existing code and stable framework
  APIs before adding a helper or dependency. Prefer Server Components and use
  client boundaries for state, events, and browser APIs.
- Validate external input and keep secrets server-side. Derive caller identity
  from trusted server auth and enforce ownership at the protected operation.
- For UI changes, follow the existing tokens and primitives. Check visible focus,
  keyboard interaction, narrow layouts, and affected links and controls.
- Use pnpm and update its lockfile when dependencies change. Follow the managed
  Next.js and Convex guidance below. Consult version-matched vendor docs when
  installed docs or types leave an API unclear.

## Review and verification

- Keep routine work direct. For substantial design decisions, compare the
  simplest viable options first. For high-risk or requested independent review,
  give `image_generator_reviewer` the intended behavior and a bounded diff.
  Use the main agent or a separate validator for checks against acceptance
  criteria. Give reviewers and validators distinct assignments.
- Use `$verify-image-generator` for the checks affected by the change. Inspect
  the final diff and report observed outcomes and any unverified behavior.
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
