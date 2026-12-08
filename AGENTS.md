# AI Image Generator

This is a small Next.js App Router app using React, strict TypeScript, pnpm,
Tailwind CSS, and shadcn/ui.

## Where to work

- `src/app` owns routes, layouts, and global design tokens.
- `src/components/ui` contains reusable primitives. Check the existing
  components and tokens before adding new ones.
- `src/components`, `src/hooks`, and `src/lib` hold shared UI, hooks, and
  utilities. Keep feature-specific code with its owner.

## Engineering rules

- Keep changes scoped to the current request. Treat tutorial snippets and
  planned features as context until the user asks to implement them.
- Check the working tree and read the latest version of each file before
  editing. Build on the user's in-progress changes. Ask for direction if the
  edits conflict.
- Prefer Server Components and native framework features. Use Client Components
  at boundaries that need state, event handlers, or browser APIs.
- Keep changes focused and readable. Inspect existing implementations before
  creating a helper or dependency. Clean up temporary code and unused imports
  introduced by your changes.
- For fixes, improvements, and other edits, preserve existing code and edit it
  in place where possible. Keep existing links, controls, content, and unfinished
  work. Ask before removing existing code or functionality unless the user has
  already authorized the removal.
- Use strict types and validate untrusted input. Keep secrets server-side and
  enforce authorization at the operation that reads or writes protected data.
- Use accessible primitives and semantic tokens. Check keyboard interaction,
  visible focus, and narrow layouts on the routes you change.
- Use pnpm and include the lockfile when dependencies change. Verify version-sensitive
  APIs against installed Next.js docs or the relevant official vendor docs.

## Verification

- `pnpm dev` runs the development server.
- `pnpm lint` runs ESLint.
- `pnpm exec next typegen` followed by `pnpm exec tsc --noEmit` checks types.
- `pnpm build` checks the production build.
- Review the diff for unintended removals before handing off.
- After visual changes, verify existing controls keep their labels,
  destinations, and visibility rules. Check relevant viewport widths,
  including links whose target sections are still being built.
- Run the checks affected by your patch and verify changed user flows in a
  browser. Record the checks that ran and any coverage gaps in the handoff.

## Agent tools

- Use `$verify-image-generator` for the repository's verification workflow.
- For independent review requested by the user, use
  `image_generator_reviewer` and give it the intended behavior and diff scope.
- Use the OpenAI Docs MCP server for current Codex guidance.
- Read [engineering notes](docs/engineering-notes.md) before revisiting a
  recorded decision. Add a note when a verified finding will help a future task.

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
