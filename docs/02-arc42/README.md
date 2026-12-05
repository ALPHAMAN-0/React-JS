# Architecture (arc42)

This folder describes the architecture of the React-JS repository in the 12 sections of the
[arc42](https://arc42.org) template. The repository is a learning collection, not one product.
It has three groups of code: static HTML demos, three Create React App projects (`my-app`,
`todolist` and `portal.aiub`), and one full-stack exercise in `Jubayer task/` with a Vite and React
frontend, a NestJS backend and a MySQL database. Each group has its own manifest and runs on its own.

## Sections

| § | Section | Summary for this project |
|---|---------|--------------------------|
| 1 | [Introduction and goals](01-introduction-and-goals.md) | A practice collection for React and full-stack wiring, with the main features of each folder and the quality goals. |
| 2 | [Architecture constraints](02-architecture-constraints.md) | Runtime versions, fixed ports, the MySQL 8.0 requirement from the brief, and the folder conventions. |
| 3 | [Context and scope](03-context-and-scope.md) | Learner and Reviewer as users, and the interfaces to the database, the AI API and the CDNs. |
| 4 | [Solution strategy](04-solution-strategy.md) | One project per folder, Create React App for beginner apps, and Vite, NestJS and MySQL for the full-stack exercise. |
| 5 | [Building block view](05-building-block-view.md) | The groups of projects, and the blocks inside My App and the full-stack exercise. |
| 6 | [Runtime view](06-runtime-view.md) | Four scenarios: the demo API call, backend start, the QR generator and a chat message. |
| 7 | [Deployment view](07-deployment-view.md) | Development only. No hosting, no CI and no app Dockerfile. Build and run commands and the one environment variable. |
| 8 | [Crosscutting concepts](08-crosscutting-concepts.md) | Validation, security headers and CORS, error handling, persistence, configuration, testing. |
| 9 | [Architecture decisions](09-architecture-decisions.md) | The index of the seven ADRs. |
| 10 | [Quality requirements](10-quality-requirements.md) | Quality tree and scenarios, with the status of each. |
| 11 | [Risks and technical debt](11-risks-and-technical-debt.md) | Secrets in code, a key in the browser, schema sync, and stale tooling. |
| 12 | [Glossary](12-glossary.md) | Terms used in the code and the docs. |

## Quick tour

Read §1 for the purpose, §3 for the context, §4 for the main choices and §5 for the blocks. The
C4 diagrams that these pages use are in [03-c4-model](../03-c4-model/README.md). The decisions are
in [04-adr](../04-adr/README.md). The requirements, with their status, are in the
[traceability matrix](../05-rtm/README.md).

The root [ARCHITECTURE.md](../../ARCHITECTURE.md) is an earlier note on the directory layout. It is
not part of this docs set and was not changed.

**Evidence:** `README.md`, `ARCHITECTURE.md`, `Jubayer task/README.md`
