# Enterprise Employee & Task Management System (ETMS)

ETMS-DEV-002 previews the Nexora Global Holdings dashboard using synthetic data. Explore the dashboard at / and the disabled sign-in UI at /login. Search and filters run locally. The CSV export contains a fixed demo summary. No account, permission system or database is connected.

## Local setup

Use Git and Node.js 26 with its bundled npm to match CI. In a fresh checkout, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the URL printed by Next.js. The existing layout downloads Geist fonts from Google Fonts during compilation. Allow access to fonts.googleapis.com and fonts.gstatic.com.

No database or environment file is required. If experimenting locally, copy .env.example to .env.local and use synthetic data only. The proposed Supabase variables are unused. Never place secrets in NEXT_PUBLIC_ variables.

## Verification

Run these commands before submitting changes.

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

Use `npm run format` to apply Prettier. Type checking generates Next.js route types before running TypeScript. Add Node test files under `tests/*.test.mjs` and run from a Git checkout. After a successful build, use `npm start` to preview production with the development server stopped or on another port.

See [architecture](docs/architecture.md), [progress](docs/development-progress.md) and [agent rules](AGENTS.md).
