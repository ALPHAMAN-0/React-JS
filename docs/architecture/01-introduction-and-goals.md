# 1. Introduction and goals

## Purpose

The repo is a hands-on learning collection for React. It holds small
practice projects, from plain HTML and JavaScript pages to one full-stack
exercise with a NestJS backend and a MySQL database. The root
[README.md](../../README.md) describes the folders and suggests an order to
study them.

## Key features

What the code does, by folder:

- `HTML` (static page): a rate-limiter and queue visualization in plain HTML and JavaScript.
- `JS Refresher` (static page): a small JavaScript page with a console log, a click handler and a timer.
- `my-app` (React app): a text tool with a capitalize action, a QR code generator, a light and dark theme, and an AI chat box.
- `todolist` (React app): the default Create React App starter screen. No todo features yet.
- `portal.aiub` (React app): the default Create React App starter screen. A separate static login page sits in `portal.aiub/index.html`.
- `Jubayer task` (full stack): a Vite and React frontend that calls a NestJS API, backed by MySQL. The API has three demo endpoints. The murmur features from the assignment brief are not built yet.

## Top quality goals

These goals come from the repo's purpose and structure. They are inferred
from the code, not written by the repo owner.

1. **Learnability (inferred)**: each folder shows one topic and runs with a few commands.
2. **Independent runnability**: each project installs and starts on its own, with its own manifest. See [NFR-01](../requirements/traceability-matrix.md).
3. **Clear full-stack wiring (inferred)**: the frontend, API and database connect through a short, visible path. See [§6](06-runtime-view.md).
4. **Basic backend hardening**: the API sets security headers and CORS. See [NFR-03](../requirements/traceability-matrix.md).

## Stakeholders

| Role | Interest | Source |
|------|----------|--------|
| Repo owner and learner | Practice React and full-stack patterns | Root README |
| Reviewer or evaluator of the full-stack exercise | Runs the exercise, checks the features in the brief | `Jubayer task/README.md` (contact details omitted) |
| Future contributors | Add exercises and keep docs current | This docs set |

Requirements per goal are listed in [§10](10-quality-requirements.md).
