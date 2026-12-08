# AI Image Generator

## Local development

Use Node.js 24 and the pnpm version declared in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The App Router entry point is
`src/app/page.tsx`.

## Working with Codex

- Open a Codex chat in the repository. [AGENTS.md](AGENTS.md) gives agents the
  project context and commands.
- Run `$verify-image-generator` on a patch to follow the
  [verification workflow](.agents/skills/verify-image-generator/SKILL.md).
- For an independent pass, ask Codex to delegate the diff to
  [image_generator_reviewer](.codex/agents/image-generator-reviewer.toml).
  Give it the intended behavior and paths to review, then verify its findings
  in the main chat.
- The project config provides the read-only OpenAI Docs MCP server for
  Codex documentation. Codex loads project config in trusted repositories.
  From the repo root, run `codex mcp list` to check discovery.
- Keep decisions and useful lessons in [engineering notes](docs/engineering-notes.md).

[Official Codex customization guide](https://learn.chatgpt.com/docs/customization/overview)

## Quality checks

```bash
pnpm lint
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm build
```

GitHub Actions runs these checks on pull requests and pushes to `main`.
For changes to a user flow, also exercise the affected route in a browser.
