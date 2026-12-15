<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## ETMS development rules

- Read README.md and docs/architecture.md before changing boundaries. Keep both managed Next.js blocks above intact.
- Work within the assigned ticket. Label unapproved requirements and architecture decisions provisional. Ask before adding services or changing data contracts.
- Keep TypeScript strict. Prefer Server Components and isolate browser interaction in small client components. Follow the existing Tailwind and App Router conventions.
- Use synthetic fixtures only. Never print credentials or commit local settings. Treat NEXT_PUBLIC_ values as public. Keep privileged access on the server.
- Use npm and commit dependency lockfile updates together with package changes. Add tests for changed behavior and run the README checks. Report failures and skipped checks.
- Update docs/development-progress.md for completed work. Preserve unrelated edits. Obtain explicit authorization before pushing, deploying or applying migrations.
