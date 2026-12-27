---
status: superseded by ADR-0008
date: 2025-09-07
decision-makers: project maintainers
---

# Use Create React App for the practice apps

## Context and Problem Statement

Three practice apps, `my-app`, `todolist` and `portal.aiub`, are React apps. Each uses `react-scripts` 5.0.1 with the same `start`, `build` and `test` scripts, and their `src` files follow the Create React App template. Which tool should build and run these beginner apps?

## Decision Drivers

* The three apps should use one set of scripts.
* The default layout should be easy to follow for a beginner.

## Considered Options

* Create React App (react-scripts 5.0.1)
* Vite, as in the full-stack exercise
* Next.js

## Decision Outcome

Chosen option: "Create React App (react-scripts 5.0.1)", because the three apps share one set of scripts (`npm start`, `npm run build`, `npm test`) and the default layout is easy to follow (inferred).

### Consequences

* Good, because every practice app has the same commands.
* Good, because the default layout is easy to follow.
* Bad, because the dependency tree is heavy, with many transitive packages to update.
* Bad, because its maintainers no longer recommend Create React App (inferred, see [arc42 §11](../02-arc42/11-risks-and-technical-debt.md), R-15).

### Confirmation

`my-app/package.json`, `todolist/package.json` and `portal.aiub/package.json` each depend on `react-scripts` 5.0.1 and define the same three scripts. A move to another tool would need a new ADR.

## Pros and Cons of the Options

### Vite, as in the full-stack exercise

* Good, because the dev server is faster, and the full-stack exercise already uses it.
* Bad, because it needs more setup for a beginner, and its file layout differs from the other apps (inferred).

### Next.js

* Good, because routing and server features are built in.
* Bad, because server rendering adds concepts the practice apps do not need (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence: `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json` (first added 2025-09-07), and `ARCHITECTURE.md`. The original reasoning was not recorded; points marked (inferred) are reconstructed. One template test is weak: `my-app/src/App.test.js` looks for "learn react" text that `my-app` does not render (see [RTM](../05-rtm/README.md), NFR-06).
