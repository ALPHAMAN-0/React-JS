# Requirements traceability matrix

Last reviewed: 2026-12-05

## Where the requirements come from

- **Full-stack exercise (FR-01 to FR-10)**: the feature list in `Jubayer task/README.md`, the take-home brief.
- **Root README (FR-18, FR-19)**: the folder descriptions in the root `README.md`.
- **Inferred from code**: behaviour visible in the source and config. Each such row says so in its Source column.

Requirements are not written in the repo as a numbered list. The IDs in this
matrix are new.

## Status legend

| Status | Meaning |
|--------|---------|
| Implemented | The code has the behaviour, by static reading. Not run. |
| Partial | Some of the behaviour is in the code, or the code differs from the requirement. |
| Not implemented | Described in a repo file, but missing in the code. |
| Unverified | Cannot tell from static reading (for example, depends on running a tool or a container). |

## Main table

| ID | Requirement | Source | Design (arc42 / ADR) | Implementation | Verification | Status |
|----|-------------|--------|----------------------|----------------|--------------|--------|
| FR-01 | A user can follow other users. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-02 | The timeline shows murmurs from followed users. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-03 | A user can post a murmur, as many times as the user wants. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-04 | Only the author can delete a murmur. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-05 | A user can like another user's murmur. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-06 | The timeline shows 10 murmurs per page, with pagination. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-07 | A murmur detail view shows the text and like count. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-08 | The own-user view shows name, follow counts and the user's murmurs, with a delete button. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-09 | The other-user view shows name, follow counts and that user's murmurs. | `Jubayer task/README.md` | [§5](../architecture/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-10 | Optional: user authentication. | `Jubayer task/README.md` | [§8](../architecture/08-crosscutting-concepts.md) | None in repo | None (no automated test) | Not implemented |
| FR-11 | The backend answers GET on the hello route with a fixed greeting. | Inferred from code | [§6](../architecture/06-runtime-view.md), [ADR-0005](../adr/0005-nestjs-typeorm-mysql-backend.md) | `Jubayer task/server/src/app.controller.ts`, `Jubayer task/server/src/app.service.ts` | None (no automated test) | Implemented |
| FR-12 | The frontend calls the demo POST route on load and shows the JSON reply. | Inferred from code | [§6](../architecture/06-runtime-view.md), [ADR-0004](../adr/0004-vite-react-typescript-for-full-stack-frontend.md) | `Jubayer task/src/App.tsx`, `Jubayer task/server/src/app.controller.ts` | None (no automated test) | Implemented |
| FR-13 | A text tool capitalizes the first letter of each word. The button label says "Convert to Uppercase". | Inferred from code | [§5](../architecture/05-building-block-view.md) | `my-app/src/components/Text.js` | None (no automated test) | Partial |
| FR-14 | A QR code is made from the text shared between pages. | Inferred from code | [§6](../architecture/06-runtime-view.md) | `my-app/src/components/QrGenerator.js`, `my-app/src/App.js` | None (no automated test) | Implemented |
| FR-15 | The user can switch between dark and light themes. | Inferred from code | [§5](../architecture/05-building-block-view.md) | `my-app/src/App.js`, `my-app/src/components/Navbar.js` | None (no automated test) | Implemented |
| FR-16 | A chat box sends messages to an AI chat API and shows the replies. | Inferred from code | [§6](../architecture/06-runtime-view.md), [§11](../architecture/11-risks-and-technical-debt.md) (R-01) | `my-app/src/components/ChatBox.js` | None (no automated test) | Implemented |
| FR-17 | The Features menu lists six text tools. | Inferred from code | [§5](../architecture/05-building-block-view.md) | `my-app/src/components/Navbar.js` (the menu links all point to the home route) | None (no automated test) | Not implemented |
| FR-18 | A todo list app with create, read, update and delete. | `README.md` | [§5](../architecture/05-building-block-view.md) | None in repo. `todolist/src/App.js` is the default starter screen. | None (no automated test) | Not implemented |
| FR-19 | A React clone of the AIUB portal login. | `README.md` | [§5](../architecture/05-building-block-view.md) | `portal.aiub/index.html` is a static login page, not React. `portal.aiub/src/App.js` is the default starter screen. | None (no automated test) | Partial |
| FR-20 | A visual demo of a rate limiter and a queue, in one HTML page. | Inferred from code | [§5](../architecture/05-building-block-view.md) | `HTML/index.html` | None (no automated test) | Implemented |
| NFR-01 | Each project has its own manifest and installs and starts on its own. | `README.md`, `ARCHITECTURE.md` | [ADR-0002](../adr/0002-independent-projects-without-root-manifest.md) | `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json`, `Jubayer task/src/package.json`, `Jubayer task/server/package.json` | None (no automated test) | Implemented |
| NFR-02 | Node.js is installed before the projects run. The root README says v16 or higher. The full-stack README says v20.x. | `README.md`, `Jubayer task/README.md` | [§2](../architecture/02-architecture-constraints.md) | None (no engines field in the manifests) | None (no automated test) | Unverified |
| NFR-03 | The backend sets security headers and allows cross-origin calls. | Inferred from code | [§8](../architecture/08-crosscutting-concepts.md), [§10](../architecture/10-quality-requirements.md) | `Jubayer task/server/src/main.ts` | None (no automated test) | Implemented |
| NFR-04 | The local database starts with one command and loads sample data. | `Jubayer task/README.md` | [§7](../architecture/07-deployment-view.md), [ADR-0006](../adr/0006-mysql-in-docker-compose-for-local-development.md) | `Jubayer task/db/docker-compose.yml`, `Jubayer task/db/init_db/test.sql` | None (no automated test) | Unverified |
| NFR-05 | In development, the frontend forwards api calls to the backend on port 3001. | Inferred from code | [§6](../architecture/06-runtime-view.md), [ADR-0004](../adr/0004-vite-react-typescript-for-full-stack-frontend.md) | `Jubayer task/src/vite.config.ts` | None (no automated test) | Implemented |
| NFR-06 | Each CRA app has a smoke test that renders `App`. | Inferred from code (CRA template) | [§8](../architecture/08-crosscutting-concepts.md) | `my-app/src/App.js`, `todolist/src/App.js`, `portal.aiub/src/App.js` | `my-app/src/App.test.js`, `todolist/src/App.test.js`, `portal.aiub/src/App.test.js` | Unverified |

## Coverage summary

- Requirements: 26 in total, 20 functional (FR) and 6 non-functional (NFR).
- With automated tests: 1 (NFR-06). The tests check the template text only. By static reading, `my-app/src/App.test.js` looks for text the app does not render, so it probably fails. This was not run.
- Status counts: 9 Implemented, 2 Partial, 12 Not implemented, 3 Unverified.
- Partial or missing: 14 (12 Not implemented, 2 Partial).

## Gaps

Requirements without automated tests: 25 of 26. Only NFR-06 has a test file, and it is not confirmed to pass.

Documented features missing from the code:

- FR-01 to FR-10: the whole murmur feature set in `Jubayer task/README.md`. The backend has no users or posts routes, and the `User` entity is not used by any route.
- FR-17: the six Features menu tools in `my-app/src/components/Navbar.js`.
- FR-18: the todo list CRUD described in the root README.
- FR-19: the React portal clone described in the root README.
- The `MCQ Practice` folder, named in the root README, is not in the repo.

Mismatches between docs and code:

- The root README calls `HTML/` a basic React integration file. The code is a rate-limiter demo (FR-20).
- The text tool button says "Convert to Uppercase", but the code capitalizes words (FR-13).
- The AI key is read in the browser (FR-16). See [§11](../architecture/11-risks-and-technical-debt.md), R-01.
