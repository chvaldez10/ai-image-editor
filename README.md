# AI Image Generator

## Local development

Use Node.js 24 and the pnpm version declared in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev:next
```

Open [localhost:3000](http://localhost:3000). The App Router entry point is
`src/app/page.tsx`. For a browser session with Clerk, put your development
`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` in the ignored
`.env.local` file. Keep the secret key server-side. Set
`NEXT_PUBLIC_CONVEX_URL` if the flow needs a Convex deployment. Use `pnpm dev`
when you intend to start both Next.js and the Convex development workflow.
[Clerk environment variables](https://clerk.com/docs/guides/development/clerk-environment-variables)

## Working with Codex

Open a new chat in the trusted repository. [AGENTS.md](AGENTS.md) carries the
project rules and [engineering notes](docs/engineering-notes.md) hold durable
decisions. The [verification skill](.agents/skills/verify-image-generator/SKILL.md)
is available on explicit request.
Use the [custom reviewer](.codex/agents/image-generator-reviewer.toml) for a
bounded independent diff review. The main chat owns fixes and evidence. If
the reviewer is unavailable, review the diff in the main chat and report the
independent review gap.

The project config declares OpenAI Docs MCP. From the repo root,
`codex mcp list` checks registration. To check connectivity, use the docs
search or fetch tool in a new chat. If it is unavailable, use the official
documentation directly. Convex MCP is optional for live operations and is
configured separately when the work requires it.
[Codex customization](https://learn.chatgpt.com/docs/customization/overview)

## Quality checks

Run these static checks at the end of local work. Lint uses Oxlint and
`tsc` is the TypeScript 7 compiler.

```bash
pnpm lint
pnpm exec next typegen
pnpm exec tsc --noEmit
git diff --check HEAD
```

GitHub Actions runs lint, type generation, TypeScript, and the build on pull
requests targeting `main` and on pushes to `main`. The CI build can run without
Clerk or Convex credentials. Exercise authenticated flows separately with
development credentials.

Enable the repository's local pre-commit hook once per checkout after installing
dependencies:

```bash
git config --local core.hooksPath .githooks
```

The hook checks staged changes for whitespace errors and uses Oxlint on the
staged versions of changed JavaScript and TypeScript files.

### Homepage browser smoke test

Use this on demand to check homepage layout, theme, fonts, or navigation in a
browser. Set up the development Clerk keys described above and install
Chromium once before running the suite.

```bash
pnpm exec playwright install chromium
pnpm test:smoke
```

The suite reuses the local Next.js server on port 3000 or starts one if needed.
Its browser traffic is limited to the local app. It checks the dark palette,
Inter, and header layout at eight widths from 320px to 1440px, plus keyboard
and touch navigation. Desktop and mobile screenshots are saved as test
attachments under `test-results/`.
