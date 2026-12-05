# 9. Architecture decisions

The ADRs live in [../adr/](../adr/README.md). Each one uses the Nygard
format. All of them are backfilled from the code on 2026-12-05. The original
decision dates are unknown, except ADR-0001, whose date is the date this
record was made.

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](../adr/0001-record-architecture-decisions.md) | Record architecture decisions | accepted | 2026-12-05 |
| [0002](../adr/0002-independent-projects-without-root-manifest.md) | Keep each project independent, with no root manifest | accepted | unknown |
| [0003](../adr/0003-create-react-app-for-practice-apps.md) | Use Create React App for the practice apps | accepted | unknown |
| [0004](../adr/0004-vite-react-typescript-for-full-stack-frontend.md) | Use Vite, React and TypeScript for the full-stack frontend | accepted | unknown |
| [0005](../adr/0005-nestjs-typeorm-mysql-backend.md) | Use NestJS, TypeORM and MySQL for the backend | accepted | unknown |
| [0006](../adr/0006-mysql-in-docker-compose-for-local-development.md) | Run MySQL in Docker Compose for local development | accepted | unknown |

Adding a decision: copy [template.md](../adr/template.md), take the next
number, and add a row to the table above and to the
[ADR index](../adr/README.md).
