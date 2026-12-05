# React-JS: documentation

This folder documents the React-JS repository. The repository is a collection of independent practice
projects, from static HTML pages to a full-stack exercise with a NestJS backend, a Vite and React
frontend and a MySQL database. The main technologies are React 19, Create React App, Vite, NestJS 10,
TypeORM and MySQL 8.0.

## The five pillars

| # | Pillar | What it answers | Start here |
|---|--------|-----------------|------------|
| 1 | Docs as Code | How these docs are written, reviewed and kept current | [01-docs-as-code](01-docs-as-code/README.md) |
| 2 | arc42 | The whole architecture, in 12 standard sections | [02-arc42](02-arc42/README.md) |
| 3 | C4 model | Architecture diagrams: context, containers, components, code | [03-c4-model](03-c4-model/README.md) |
| 4 | ADR (MADR) | Why each significant technical decision was made | [04-adr](04-adr/README.md) |
| 5 | RTM | Requirement, design, code and test, and the gaps | [05-rtm](05-rtm/README.md) |

## Where to start

| You are... | Read |
|------------|------|
| New to the repository | [arc42 §1 Introduction](02-arc42/01-introduction-and-goals.md), then [C4 Level 1](03-c4-model/01-system-context.md) and [Level 2](03-c4-model/02-container.md) |
| About to change the code | [Docs as Code guide](01-docs-as-code/README.md) and [ADR index](04-adr/README.md) |
| Reviewing or testing | [Traceability matrix](05-rtm/README.md), especially its [gaps](05-rtm/README.md#gaps) |
| Running the full-stack exercise | [arc42 §7 Deployment view](02-arc42/07-deployment-view.md) |

## Other documentation

- `docs/` holds no other files. The earlier layout's files were moved into the numbered folders.
- Outside `docs/`, the repository keeps its own notes, which this docs set does not change: the root [README.md](../README.md), the root [ARCHITECTURE.md](../ARCHITECTURE.md) (an earlier layout note), `CLAUDE.md`, `Instruction.md`, and the notes in the root folder such as `HTML.md`, `JS_Refresher.md`, `my-app.md`, `portal.aiub.md`, `todolist.md` and `Jubayer-*.md`. Each project folder has its own README.

## Status

| Generated | Commit | Scope |
|-----------|--------|-------|
| 2026-12-06 | `8f7c855d` | Migrated the 2026-12-05 docs to the five pillars. Added ADR-0007, FR-21 and NFR-07. The code is unchanged since `f1a2bb5d`. |
| 2026-12-05 | `8f7c855d` | First docs, in the older layout (arc42 in `docs/architecture/`, ADRs in `docs/adr/`, RTM in `docs/requirements/`). |
