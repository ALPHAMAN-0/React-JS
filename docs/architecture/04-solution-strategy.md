# 4. Solution strategy

The repo solves one problem: practice React and full-stack wiring in small,
separate pieces. The strategy below lists the main choices. Each choice links
to its ADR.

| Area | Choice | Why (source or inferred) | ADR |
|------|--------|--------------------------|-----|
| Repo layout | One folder per project, no root manifest | Each project can be learned and run alone. | [ADR-0002](../adr/0002-independent-projects-without-root-manifest.md) |
| Practice front ends | Create React App (react-scripts 5.0.1) | Used by `my-app`, `todolist` and `portal.aiub`. Gives a simple start for beginners (inferred). | [ADR-0003](../adr/0003-create-react-app-for-practice-apps.md) |
| Full-stack front end | Vite, React 19 and TypeScript | Fast dev server with a proxy for `/api`. Strict TypeScript config (inferred). | [ADR-0004](../adr/0004-vite-react-typescript-for-full-stack-frontend.md) |
| Backend | NestJS 10, TypeORM and mysql2 | Required by the exercise brief. Modules and decorators give a structure to learn (inferred). | [ADR-0005](../adr/0005-nestjs-typeorm-mysql-backend.md) |
| Database | MySQL 8.0 in Docker Compose | Required by the brief. Compose gives the same database on every machine. | [ADR-0006](../adr/0006-mysql-in-docker-compose-for-local-development.md) |
| Records | Architecture Decision Records | Keeps the reasons for choices next to the code. | [ADR-0001](../adr/0001-record-architecture-decisions.md) |

## How the strategy meets the quality goals

- **Learnability**: each folder is small and uses one framework. See [§1](01-introduction-and-goals.md).
- **Runnability**: each project has its own scripts. See [§7](07-deployment-view.md).
- **Full-stack wiring**: the Vite proxy forwards the api prefix to the backend. See [§6](06-runtime-view.md).
- **Backend baseline**: `helmet` and CORS are set in the bootstrap code. See [§8](08-crosscutting-concepts.md).
