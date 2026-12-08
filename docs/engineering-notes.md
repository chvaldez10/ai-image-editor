# Engineering notes

Keep dated, verified observations here when they will change how someone
approaches future work. Include the decision, its reason, and how to verify it.
Keep credentials, private data, and transient task logs out of shared notes.

## Landing-page animation · 2026-12-08

The floating shapes respond to `window.scrollY`. The current landing page
fits in a viewport, so a smoke test needs to temporarily increase document
height in the browser. Scroll and check that the individual shapes move at
different rates. Remove the temporary height override after the check.

## Codex memories

The repository carries shared context through these notes and `AGENTS.md`.
Codex's local Memories feature can help recall preferences on a selected
machine. Manage it in **Settings → Personalization** and use `/memories` for
chat-level controls. Keep verified project decisions in version control so
they are available to every contributor.

[Official Codex Memories guide](https://learn.chatgpt.com/docs/customization/memories?surface=app)
