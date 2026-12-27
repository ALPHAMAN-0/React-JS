# Architecture Decision Records

This folder records the significant technical decisions of the React-JS repository in the
[MADR](https://adr.github.io/madr/) 4.0 format: one file per decision, numbered, never deleted.
Accepted records are never rewritten. A change of direction gets a new record that supersedes the
old one.

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](0001-use-markdown-architectural-decision-records.md) | Use Markdown Architectural Decision Records | accepted | 2026-12-06 |
| [0002](0002-independent-projects-without-root-manifest.md) | Keep each project independent, with no root manifest | accepted | 2025-09-07 |
| [0003](0003-create-react-app-for-practice-apps.md) | Use Create React App for the practice apps | superseded by [0008](0008-vite-for-practice-apps.md) | 2025-09-07 |
| [0004](0004-vite-react-typescript-for-full-stack-frontend.md) | Use Vite, React and TypeScript for the full-stack frontend | accepted | 2025-12-21 |
| [0005](0005-nestjs-typeorm-mysql-backend.md) | Use NestJS, TypeORM and MySQL for the backend | accepted | 2025-12-21 |
| [0006](0006-mysql-in-docker-compose-for-local-development.md) | Run MySQL in Docker Compose for local development | accepted | 2025-12-21 |
| [0007](0007-call-the-ai-chat-api-from-the-browser.md) | Call the AI chat API directly from the browser | accepted | 2025-12-23 |
| [0008](0008-vite-for-practice-apps.md) | Use Vite for the practice apps | accepted | 2026-12-27 |

The dates of ADR-0002 to ADR-0007 are the first git commit that adds the evidence file for the
decision. Those records were backfilled from the code; the original reasoning was not recorded.
ADR-0001 is dated when it was converted to MADR. The Nygard-format record it replaces was dated
2026-12-05.

## Adding a decision

1. Copy [template.md](template.md) to the next free number: `NNNN-short-title.md`.
2. Fill it in with `status: proposed`, and put it in the same commit (or pull request) as the
   code change.
3. Set `status: accepted` when the change is merged, and add a row to this table and to
   [arc42 §9](../02-arc42/09-architecture-decisions.md).
4. To change an accepted decision, write a new ADR and set the old one's status to
   `superseded by ADR-NNNN`. Do not edit the old ADR's content.
