---
status: accepted
date: 2026-12-27
decision-makers: project maintainers
---

# Use Vite for the practice apps

## Context and Problem Statement

`my-app`, `todolist` and `portal.aiub` were built with Create React App ([ADR-0003](0003-create-react-app-for-practice-apps.md)). `react-scripts` 5.0.1 is no longer maintained, and `npm audit` reported 19 high-level warnings in each app that came from it. Which tool should build and run these apps now?

## Decision Drivers

* Known security problems in the development tools should be gone.
* The commands a learner types should stay the same.
* The apps should look and work as before.

## Considered Options

* Vite with Vitest
* Stay on Create React App and override single packages
* Next.js

## Decision Outcome

Chosen option: "Vite with Vitest", because it is maintained, the full-stack exercise already uses it, and the apps need only small changes.

### Consequences

* Good, because `npm audit` reports no known problems in the three apps.
* Good, because `npm start`, `npm run build` and `npm test` still work, on the same port (3000) and with the same output folder (`build`).
* Good, because an existing `my-app` `.env` file still works. `my-app/vite.config.js` keeps the `REACT_APP_` prefix.
* Neutral, because files with JSX now end in `.jsx`, and `index.html` moved out of `public/`.
* Bad, because `portal.aiub` differs from the other two apps. Its top folder already holds a static login page named `index.html`, so its React page is `portal.aiub/src/index.html` and Vite uses `src` as its root.
* Bad, because the test tools need a recent Node.js (the latest v22 or v24).

### Confirmation

The three `package.json` files depend on `vite` and `vitest`, and none depends on `react-scripts`. `npm run build`, `npm test` and `npm audit` pass in each app.

## Pros and Cons of the Options

### Stay on Create React App and override single packages

* Good, because no file changes are needed.
* Bad, because each new security problem needs another override, and the tool gets no fixes.

### Next.js

* Good, because routing and server features are built in.
* Bad, because server rendering adds concepts the practice apps do not need.

## More Information

Supersedes [ADR-0003](0003-create-react-app-for-practice-apps.md). The AI key is still readable in the browser bundle of `my-app` (R-01 in [arc42 §11](../02-arc42/11-risks-and-technical-debt.md)); this decision does not change that.
