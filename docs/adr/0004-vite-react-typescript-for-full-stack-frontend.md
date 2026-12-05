# ADR-0004: Use Vite, React and TypeScript for the full-stack frontend

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown.

## Context
The full-stack exercise in `Jubayer task/src` needs a React frontend that calls a backend on another port. Its manifest lists Vite 5, React 19 and TypeScript 5. Its `tsconfig.json` turns on strict mode and unused-code checks. Its `vite.config.ts` proxies the api prefix to port 3001, so the browser sees one origin during development.

## Decision
We use Vite with React 19 and TypeScript in strict mode for the full-stack frontend. The Vite dev server proxies the api prefix to the backend.

## Alternatives Considered
### Alternative 1: Create React App, as in the practice apps
- **Pros**: Same tool as the other practice apps.
- **Cons**: Slower dev server. The proxy setting is more work.
- **Why not**: Not stated in the repo (inferred).

### Alternative 2: Next.js
- **Pros**: API routes and server rendering in one project.
- **Cons**: The brief asks for a separate NestJS backend, so an extra server layer is not needed.
- **Why not**: Not stated in the repo (inferred).

## Consequences
### Positive
- Fast dev server and a simple build (`vite build`).
- Strict types catch mistakes in the frontend code.
- The proxy keeps the browser on one origin during development.

### Negative
- Lint and test tools for the project are partly stale: the ESLint, Jest and README files name Nuxt or Vue (see [§11](../architecture/11-risks-and-technical-debt.md), R-09).
- Two lockfiles exist (R-10).

### Risks
- The proxy only applies in development. A production build needs its own routing for `/api` (not defined in the repo).
