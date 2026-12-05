# Requirements traceability matrix

This matrix links each requirement to its design (arc42 section or ADR), its code and its tests. It was
traced against the code as it is at commit `f1a2bb5d`, the last code change. `HEAD` is `8f7c855d`, the
commit that added the first docs, and it changes no code. The date of this migration is 2026-12-06.

Requirements come from three sources, in this order of trust: the take-home brief
(`Jubayer task/README.md`, FR-01 to FR-10), the root README (FR-18 and FR-19), and behaviour that the
code shows (marked `Inferred from code`). Requirement IDs are not numbered in the repository. The IDs in this
matrix are new. A requirement that no longer holds keeps its row with status `Removed`.

**Status legend:** `Implemented` (the code does what the requirement says) · `Partial` (some of it is in the
code) · `Not implemented` (stated but missing in code) · `Unverified` (the code exists, but reading it
cannot tell whether it works) · `Removed` (dropped, kept for history).

## Functional requirements

| ID | Requirement | Source | Design | Implementation | Verification | Status |
|----|-------------|--------|--------|----------------|--------------|--------|
| FR-01 | A user can follow other users. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-02 | The timeline shows murmurs from followed users. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-03 | A user can post a murmur as many times as the user wants. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-04 | Only the author can delete a murmur. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-05 | A user can like another user's murmur. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-06 | The timeline shows 10 murmurs per page, with pagination. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-07 | A murmur detail view shows the text and the like count. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-08 | The own-user view shows name, follow counts and the user's murmurs, with a delete button. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-09 | The other-user view shows name, follow counts and that user's murmurs. | `Jubayer task/README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo | None (no automated test) | Not implemented |
| FR-10 | Optional: user authentication. | `Jubayer task/README.md` | [§8](../02-arc42/08-crosscutting-concepts.md) | None in repo | None (no automated test) | Not implemented |
| FR-11 | The backend answers GET on the hello route with a fixed greeting. | Inferred from code | [§6](../02-arc42/06-runtime-view.md), [ADR-0005](../04-adr/0005-nestjs-typeorm-mysql-backend.md) | `Jubayer task/server/src/app.controller.ts`, `Jubayer task/server/src/app.service.ts` | None (no automated test) | Implemented |
| FR-12 | The frontend calls the demo POST route on load and shows the JSON reply. | Inferred from code | [§6](../02-arc42/06-runtime-view.md), [ADR-0004](../04-adr/0004-vite-react-typescript-for-full-stack-frontend.md) | `Jubayer task/src/App.tsx`, `Jubayer task/server/src/app.controller.ts` | None (no automated test) | Implemented |
| FR-13 | A text tool capitalizes the first letter of each word. The button label says "Convert to Uppercase", which does not match the behaviour. | Inferred from code | [§5](../02-arc42/05-building-block-view.md) | `my-app/src/components/Text.js` | None (no automated test) | Implemented |
| FR-14 | A QR code is made from the text shared between pages. | Inferred from code | [§6](../02-arc42/06-runtime-view.md) | `my-app/src/components/QrGenerator.js`, `my-app/src/App.js` | None (no automated test) | Implemented |
| FR-15 | The user can switch between dark and light themes. | Inferred from code | [§5](../02-arc42/05-building-block-view.md) | `my-app/src/App.js`, `my-app/src/components/Navbar.js` | None (no automated test) | Implemented |
| FR-16 | A chat box sends messages to an AI chat API and shows the replies. | Inferred from code | [§6](../02-arc42/06-runtime-view.md), [ADR-0007](../04-adr/0007-call-the-ai-chat-api-from-the-browser.md), [§11](../02-arc42/11-risks-and-technical-debt.md) (R-01) | `my-app/src/components/ChatBox.js` | None (no automated test) | Implemented |
| FR-17 | The Features menu lists six text tools. | Inferred from code | [§5](../02-arc42/05-building-block-view.md) | `my-app/src/components/Navbar.js` (the six entries exist, but every link points to the home route) | None (no automated test) | Partial |
| FR-18 | A to-do list app with create, read, update and delete. | `README.md` | [§5](../02-arc42/05-building-block-view.md) | None in repo. `todolist/src/App.js` is the default starter screen. | None (no automated test) | Not implemented |
| FR-19 | A React clone of the AIUB portal login. | `README.md` | [§5](../02-arc42/05-building-block-view.md) | `portal.aiub/index.html` is a static login page, not React. `portal.aiub/src/App.js` is the default starter screen. | None (no automated test) | Partial |
| FR-20 | A visual demo of a rate limiter and a queue, in one HTML page. | Inferred from code | [§5](../02-arc42/05-building-block-view.md) | `HTML/index.html` | None (no automated test) | Implemented |
| FR-21 | The backend answers GET on the test route by returning the query string it receives. | Inferred from code | [§5](../02-arc42/05-building-block-view.md), [ADR-0005](../04-adr/0005-nestjs-typeorm-mysql-backend.md) | `Jubayer task/server/src/app.controller.ts` | None (no automated test) | Implemented |

## Non-functional requirements

| ID | Requirement | Source | Design | Implementation | Verification | Status |
|----|-------------|--------|--------|----------------|--------------|--------|
| NFR-01 | Each project has its own manifest, and it installs and starts on its own. | `README.md`, `ARCHITECTURE.md` | [ADR-0002](../04-adr/0002-independent-projects-without-root-manifest.md) | `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json`, `Jubayer task/src/package.json`, `Jubayer task/server/package.json` | None (no automated test) | Implemented |
| NFR-02 | Node.js is installed before the projects run. The root README says v16 or higher, and the full-stack README says v20.x. | `README.md`, `Jubayer task/README.md` | [§2](../02-arc42/02-architecture-constraints.md) | None (no `engines` field in the manifests) | None (no automated test) | Unverified |
| NFR-03 | The backend sets security headers and allows cross-origin calls. | Inferred from code | [§8](../02-arc42/08-crosscutting-concepts.md), [§10](../02-arc42/10-quality-requirements.md) | `Jubayer task/server/src/main.ts` | None (no automated test) | Implemented |
| NFR-04 | The local database starts with one command and loads sample data. | `Jubayer task/README.md` | [§7](../02-arc42/07-deployment-view.md), [ADR-0006](../04-adr/0006-mysql-in-docker-compose-for-local-development.md) | `Jubayer task/db/docker-compose.yml`, `Jubayer task/db/init_db/test.sql` | None (no automated test) | Unverified |
| NFR-05 | In development, the frontend forwards `/api` calls to the backend on port 3001. | Inferred from code | [§6](../02-arc42/06-runtime-view.md), [ADR-0004](../04-adr/0004-vite-react-typescript-for-full-stack-frontend.md) | `Jubayer task/src/vite.config.ts` | None (no automated test) | Implemented |
| NFR-06 | Each Create React App project has a smoke test that renders `App`. | Inferred from code (CRA template) | [§8](../02-arc42/08-crosscutting-concepts.md) | `my-app/src/App.js`, `todolist/src/App.js`, `portal.aiub/src/App.js` | `my-app/src/App.test.js`, `todolist/src/App.test.js`, `portal.aiub/src/App.test.js` | Unverified |
| NFR-07 | The AI API key never reaches the browser. | Inferred from code (quality scenario QS-04 in [§10](../02-arc42/10-quality-requirements.md)) | [§8](../02-arc42/08-crosscutting-concepts.md), [ADR-0007](../04-adr/0007-call-the-ai-chat-api-from-the-browser.md) | `my-app/src/components/ChatBox.js` | None (no automated test) | Not implemented |

## Coverage summary

| Measure | Count |
|---------|-------|
| Requirements | 28 (21 FR, 7 NFR) |
| With an automated test | 1 (NFR-06, and that test is not confirmed to pass) |
| Implemented / Partial / Not implemented / Unverified / Removed | 11 / 2 / 12 / 3 / 0 |

New IDs in this migration: FR-21 and NFR-07. No ID was renumbered or reused.

## Gaps

- **No automated test:** 27 of 28 requirements. Only NFR-06 has a test file, and by static reading `my-app/src/App.test.js` probably fails, because it looks for text that `my-app` does not render (R-08 in [§11](../02-arc42/11-risks-and-technical-debt.md)). The tests were not run.
- **Stated but not implemented:** FR-01 to FR-10 (the whole murmur feature set in `Jubayer task/README.md`), and FR-18 (the to-do list in the root README). The backend has no users or posts routes, and the `User` entity is not used by any route.
- **Not met:** NFR-07. The AI key is read from `REACT_APP_OPENROUTER_API_KEY` in the browser (R-01).
- **Partial:** FR-17 (the Features menu lists six tools, but none of them opens a tool) and FR-19 (the AIUB login is a static page, and the React app is the starter screen).
- **Unverified:** NFR-02 (Node version conflict), NFR-04 (database start, not run) and NFR-06 (smoke test, not run).
- **Mismatches between docs and code:** the root README calls `HTML/` a basic React integration file, but it is a rate-limiter demo (FR-20). The Text Tool button says "Convert to Uppercase", but it capitalizes words (FR-13). The root README lists an `MCQ Practice/` folder that is not in the repository.
