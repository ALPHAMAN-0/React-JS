---
status: accepted
date: 2025-09-07
decision-makers: project maintainers
---

# Keep each project independent, with no root manifest

## Context and Problem Statement

The repository holds several top-level project folders with different stacks: two static pages, three Create React App apps and one full-stack exercise. Each has its own `package.json` and lock file. The root has no manifest. How should the projects be arranged so that a learner can open one folder and run it without the others?

## Decision Drivers

* A learner can run one project at a time.
* The projects use different stacks (CRA, Vite, NestJS).
* A broken dependency in one project should not affect the others.

## Considered Options

* Keep each project in its own folder, with its own manifest, and no root manifest
* npm or pnpm workspaces
* One CRA app with a route for each exercise

## Decision Outcome

Chosen option: "Keep each project in its own folder, with its own manifest, and no root manifest", because each folder then runs alone, and a broken dependency in one project does not affect the others. The root `ARCHITECTURE.md` states this layout.

### Consequences

* Good, because the root README gives the commands for each folder.
* Good, because a broken dependency in one project does not affect the others.
* Bad, because dependencies repeat across projects, and so do CRA boilerplate files such as `reportWebVitals.js`.
* Bad, because lint and test tools must be set up in each project.

### Confirmation

The root has no `package.json`, and each project folder has its own manifest (`my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json`, `Jubayer task/src/package.json`, `Jubayer task/server/package.json`). A root manifest would show that this decision was reversed.

## Pros and Cons of the Options

### Keep each project in its own folder

* Good, because each folder is a separate learning unit.
* Bad, because versions can drift between projects. The React ranges already differ: `^19.0.0` in `Jubayer task/src/package.json`, `^19.1.1` in `my-app/package.json`, and `^19.2.3` in `todolist/package.json` and `portal.aiub/package.json`.

### npm or pnpm workspaces

* Good, because there is one install and shared dependencies.
* Bad, because the projects are tied together, and mixed stacks (CRA, Vite, NestJS) are harder to manage (inferred).

### One CRA app with a route for each exercise

* Good, because there is one app to start.
* Bad, because exercises share state and dependencies, which makes one exercise harder to read on its own (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence: `my-app/package.json` (first added 2025-09-07), `todolist/package.json`, `portal.aiub/package.json`, `Jubayer task/server/package.json`, `ARCHITECTURE.md`. The original reasoning was not recorded; points marked (inferred) are reconstructed. The first commit of the repository is dated 2025-09-07, so that is the earliest git evidence for this decision.
