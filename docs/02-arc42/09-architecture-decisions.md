# 9. Architecture decisions

The decisions are recorded in MADR 4.0 format in [../04-adr/](../04-adr/README.md). Accepted records
are never rewritten. A change of direction gets a new record that supersedes the old one.

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](../04-adr/0001-use-markdown-architectural-decision-records.md) | Use Markdown Architectural Decision Records | accepted | 2026-12-06 |
| [0002](../04-adr/0002-independent-projects-without-root-manifest.md) | Keep each project independent, with no root manifest | accepted | 2025-09-07 |
| [0003](../04-adr/0003-create-react-app-for-practice-apps.md) | Use Create React App for the practice apps | superseded by [0008](../04-adr/0008-vite-for-practice-apps.md) | 2025-09-07 |
| [0004](../04-adr/0004-vite-react-typescript-for-full-stack-frontend.md) | Use Vite, React and TypeScript for the full-stack frontend | accepted | 2025-12-21 |
| [0005](../04-adr/0005-nestjs-typeorm-mysql-backend.md) | Use NestJS, TypeORM and MySQL for the backend | accepted | 2025-12-21 |
| [0006](../04-adr/0006-mysql-in-docker-compose-for-local-development.md) | Run MySQL in Docker Compose for local development | accepted | 2025-12-21 |
| [0007](../04-adr/0007-call-the-ai-chat-api-from-the-browser.md) | Call the AI chat API directly from the browser | accepted | 2025-12-23 |
| [0008](../04-adr/0008-vite-for-practice-apps.md) | Use Vite for the practice apps | accepted | 2026-12-27 |

ADR-0002 to ADR-0007 were backfilled from the code. The dates are the first git commit that adds the
evidence file. The original reasoning was not recorded.

To add a decision, copy [template.md](../04-adr/template.md), take the next number and add a row to the
table above and to the [ADR index](../04-adr/README.md).

**Evidence:** `docs/04-adr/`, `my-app/package.json`, `Jubayer task/src/vite.config.ts`, `Jubayer task/server/package.json`, `Jubayer task/db/docker-compose.yml`, `my-app/src/components/ChatBox.jsx`
