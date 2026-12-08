# Engineering notes

Keep dated, verified observations here when they will change how someone
approaches future work. Include the decision, its reason, and how to verify it.
Keep credentials, private data, and transient task logs out of shared notes.

## Landing-page animation · 2026-12-08

The floating shapes respond to `window.scrollY`. The current landing page
fits in a viewport, so a smoke test needs to temporarily increase document
height in the browser. Scroll and check that the individual shapes move at
different rates. Switch the browser to reduced motion while scrolled and
check that the shapes stay still. Remove the temporary height override after
the check.

The homepage uses a slate background and Inter. Check the computed styles in
a browser when changing global theme tokens. The Tailwind dev server kept its
previous generated font token during the audit even after the CSS edit. Check
a fresh build as well when assessing a font change.

## Codex memories

The repository carries shared context through these notes and `AGENTS.md`.
Codex's local Memories feature can help recall preferences on a selected
machine. Manage it in **Settings → Personalization** and use `/memories` for
chat-level controls. Treat recalled details as leads and verify them against
current source and project guidance.

Keep durable regression lessons here when future work depends on them. Record
the date, affected contract or flow, what caused the regression, and the check
that catches it. Link to the relevant code, test, or decision. Update an
existing entry when the evidence changes.

[Official Codex Memories guide](https://learn.chatgpt.com/docs/customization/memories?surface=app)

## Agent tooling

The Convex CLI maintains the skill sets under `.agents/skills` (Codex) and
`.claude/skills` (Claude Code). Keep the shipped copies and lockfile in sync
through the installed CLI when deliberately refreshing them. Load the smallest
relevant skill, and confirm any proposed command against the installed version.

Some bundled workflows reference a findings schema and bus that are absent
from this repository. Use concrete findings in the task report. The default
Convex Auth skill installs a different sign-in stack. Consult the Clerk
integration docs when working on the current authentication flow. The Convex
guidelines use `tokenIdentifier` for stored owner identity. Add a local user
record only if the data model needs one.

Installed Convex CLI code classifies insights as `readOnlyNoPii`. These tools
need neither production access flag. Check the tool's access class in the
installed CLI before starting an MCP server for live work. Use a narrowly
scoped non-production target for ordinary verification. A skill's verification
steps do not authorize a push, deployment, or broader access.
