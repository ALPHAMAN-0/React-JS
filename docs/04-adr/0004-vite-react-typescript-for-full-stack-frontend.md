---
status: accepted
date: 2025-12-21
decision-makers: project maintainers
---

# Use Vite, React and TypeScript for the full-stack frontend

## Context and Problem Statement

The full-stack exercise in `Jubayer task/src` needs a React frontend that calls a backend on another port. The browser should see one origin during development. Which build tool and language should the frontend use?

## Decision Drivers

* A fast dev server.
* The browser must reach the backend without a second origin during development.
* Type errors should be caught early.

## Considered Options

* Vite with React 19 and TypeScript in strict mode
* Create React App, as in the practice apps
* Next.js

## Decision Outcome

Chosen option: "Vite with React 19 and TypeScript in strict mode", because the dev server is fast, the Vite proxy forwards `/api` to the backend so the browser stays on one origin, and strict types catch mistakes in the frontend code.

### Consequences

* Good, because the dev server is fast and the build is simple (`vite build`).
* Good, because strict types catch mistakes in the frontend code.
* Good, because the proxy keeps the browser on one origin during development.
* Bad, because lint and test tools are partly stale: the ESLint and Jest files name Nuxt or Vue (see [arc42 §11](../02-arc42/11-risks-and-technical-debt.md), R-09).
* Bad, because two lock files exist (R-10).

### Confirmation

`Jubayer task/src/package.json` lists `vite` ^5.0.0, `react` ^19.0.0 and `typescript`. `Jubayer task/src/vite.config.ts` defines the `/api` proxy to `http://localhost:3001`. `Jubayer task/src/tsconfig.json` turns on strict mode.

## Pros and Cons of the Options

### Create React App, as in the practice apps

* Good, because it is the same tool as the other practice apps.
* Bad, because the dev server is slower, and the proxy setting is more work (inferred).

### Next.js

* Good, because API routes and server rendering live in one project.
* Bad, because the brief asks for a separate NestJS backend, so an extra server layer is not needed (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence: `Jubayer task/src/package.json`, `Jubayer task/src/vite.config.ts`, `Jubayer task/src/tsconfig.json`. The earliest git evidence is the commit that first added `Jubayer task/src/vite.config.ts` on 2025-12-21. The proxy applies only in development. A production build needs its own routing for `/api`, which the repository does not define.
