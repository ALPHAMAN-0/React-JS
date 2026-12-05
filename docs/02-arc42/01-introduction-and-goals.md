# 1. Introduction and goals

The repository is a hands-on learning collection for React. It holds small practice projects, from plain
HTML and JavaScript pages to one full-stack exercise with a NestJS backend and a MySQL database.
The root [README.md](../../README.md) lists the folders.

## Requirements overview

The full list, with IDs and status, is in the [traceability matrix](../05-rtm/README.md). The main
features, by folder:

- `HTML/` (static page): a rate-limiter and queue visualization, in plain HTML and JavaScript (FR-20).
- `JS Refresher/` (static page): a small JavaScript page with a console log, a click handler and a timer.
  It calls `alert` on each document click.
- `my-app/` (React app): a text tool that capitalizes words, a QR code generator, a dark and light
  theme, and an AI chat box (FR-13 to FR-16).
- `todolist/` (React app): the default Create React App starter screen. No to-do features yet (FR-18).
- `portal.aiub/` (React app): the default Create React App starter screen. The AIUB login page is a
  separate static file, `portal.aiub/index.html` (FR-19).
- `Jubayer task/` (full stack): a Vite and React frontend that calls a NestJS API, backed by MySQL.
  The API has three demo routes. The murmur features from the brief are not built yet (FR-01 to FR-10).

## Quality goals

These goals come from the repository's purpose and structure. None is written in the repository, so
each motivation is inferred from the code.

| Priority | Quality goal | Motivation | Requirement |
|----------|--------------|------------|-------------|
| 1 | Maintainability (learnability) | Each folder shows one topic and runs with a few commands (inferred). | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| 2 | Portability and runnability | Each project installs and starts on its own, with its own manifest. | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| 3 | Security (baseline) | The API sets security headers and CORS in its bootstrap code. The AI key is not in the browser bundle, which this goal does not yet meet (inferred). | NFR-03, NFR-07 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| 4 | Clear full-stack wiring (inferred) | The frontend, API and database connect through a short, visible path (see [§6](06-runtime-view.md)). | NFR-05 ([RTM](../05-rtm/README.md#non-functional-requirements)) |

## Stakeholders

| Role | Expectation |
|------|-------------|
| Learner (repository owner) | Practices React and full-stack patterns with small, separate projects. |
| Reviewer of the full-stack exercise | Runs the exercise and checks the features in the take-home brief (`Jubayer task/README.md`). |
| Future contributors | Add exercises and keep the docs current. |

**Evidence:** `README.md`, `Jubayer task/README.md`, `my-app/src/App.js`, `my-app/src/components/*.js`, `Jubayer task/server/src/app.controller.ts`, `JS Refresher/index.html`
