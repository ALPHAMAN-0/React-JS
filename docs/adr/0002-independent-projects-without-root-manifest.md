# ADR-0002: Keep each project independent, with no root manifest

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown.

## Context
The repo holds six top-level project folders with different stacks: two static pages, three CRA apps and a full-stack exercise. Each has its own `package.json` and lockfile. The root has no manifest. `ARCHITECTURE.md` at the root states this layout. A learner can open one folder and run it without the others.

## Decision
We keep each project in its own folder, with its own manifest and lockfile. We do not use a root `package.json` or workspaces.

## Alternatives Considered
### Alternative 1: npm or pnpm workspaces
- **Pros**: One install, shared dependencies, one lockfile.
- **Cons**: Projects are tied together. Mixed stacks (CRA, Vite, NestJS) are harder to manage.
- **Why not**: The repo does not say. Separate folders fit a learning collection (inferred).

### Alternative 2: One CRA app with routes for each exercise
- **Pros**: One app to start.
- **Cons**: Exercises share state and dependencies. Hard to read one at a time.
- **Why not**: Not stated in the repo (inferred).

## Consequences
### Positive
- Each folder runs alone. The root README gives the commands per folder.
- A broken dependency in one project does not affect the others.

### Negative
- Dependencies repeat across projects, and so do CRA boilerplate files such as `reportWebVitals.js`.
- Tooling such as lint or test runs must be set up in each project.

### Risks
- Versions can drift between projects. The React ranges already differ: ^19.0.0 in `Jubayer task/src`, ^19.1.1 in `my-app`, and ^19.2.3 in `todolist` and `portal.aiub`.
