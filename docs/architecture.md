# ETMS architecture

## Current implementation

Next.js 16 App Router renders the dashboard and supporting routes in src/app. The client shell handles navigation and in-memory theme state. Record filters and attendance comparisons use client state. Synthetic fixtures live in src/features/demo.ts. The login preview has disabled fields and no submission handler. The root layout loads global CSS and Geist fonts. Turbopack processes Tailwind CSS 4. Cache Components and partial prefetching remain enabled. Strict TypeScript resolves @/* to src/*. Public assets live in public/.

## Provisional organization

Routes compose features from src/features. Features may use reusable UI from src/components and utilities from src/lib. Shared modules should avoid importing routes or feature code. Keep route-specific helpers near their route. Tests live in tests/ and CI runs from .github/workflows/.

## Provisional data integration

Supabase and PostgreSQL are candidates only. No client, schema, authentication or migrations exist. Before integration, review identity, authorization, data retention and caching of user-specific results. If adopted, validate inputs on the server, enforce access policies in PostgreSQL and test isolation with synthetic accounts. Keep privileged credentials outside browser bundles and logs.
