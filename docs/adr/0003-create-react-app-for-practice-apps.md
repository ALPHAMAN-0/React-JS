# ADR-0003: Use Create React App for the practice apps

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown.

## Context
Three practice apps, `my-app`, `todolist` and `portal.aiub`, are React apps. Each uses react-scripts 5.0.1 with the same `start`, `build` and `test` scripts. Their `src` files follow the CRA template. The root README describes them as starter apps in a learning path.

## Decision
We use Create React App (react-scripts 5.0.1) to build and run the three practice apps.

## Alternatives Considered
### Alternative 1: Vite, as in the full-stack exercise
- **Pros**: Faster dev server. Already used in `Jubayer task/src`.
- **Cons**: More setup for a beginner. Different file layout from the other apps.
- **Why not**: Not stated in the repo (inferred). The practice apps were probably created first with the CRA template.

### Alternative 2: Next.js
- **Pros**: Routing and server features built in.
- **Cons**: Server rendering adds concepts the practice apps do not need.
- **Why not**: Not stated in the repo (inferred).

## Consequences
### Positive
- One set of scripts for every practice app (`npm start`, `npm run build`, `npm test`).
- The default layout is easy to follow.

### Negative
- Heavy dependency tree, with many transitive packages to update.
- Its maintainers no longer recommend CRA (inferred, see [§11](../architecture/11-risks-and-technical-debt.md), R-15).

### Risks
- The `App.test.js` files come from the template. One of them checks text that the app does not render (R-08).
