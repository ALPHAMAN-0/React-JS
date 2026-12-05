# 4. Solution strategy

The repository solves one problem: practice React and full-stack wiring in small, separate pieces.
The table lists the main choices. Each one links to its ADR, and the C4 diagrams show the result.

| Goal or problem | Approach | Decision |
|-----------------|----------|----------|
| Keep each project runnable alone | One folder per project, each with its own manifest and lock file, and no root manifest. | [ADR-0002](../04-adr/0002-independent-projects-without-root-manifest.md) |
| Give beginners a simple start | Create React App (`react-scripts` 5.0.1) for `my-app`, `todolist` and `portal.aiub`. | [ADR-0003](../04-adr/0003-create-react-app-for-practice-apps.md) |
| Fast frontend with one origin in development | Vite 5, React 19 and TypeScript (strict). The Vite dev server proxies `/api` to port 3001. | [ADR-0004](../04-adr/0004-vite-react-typescript-for-full-stack-frontend.md) |
| Backend required by the brief | NestJS 10 with TypeORM and `mysql2` on MySQL. | [ADR-0005](../04-adr/0005-nestjs-typeorm-mysql-backend.md) |
| Same database on every machine | MySQL 8.0 in Docker Compose, with seed SQL on first start. | [ADR-0006](../04-adr/0006-mysql-in-docker-compose-for-local-development.md) |
| AI chat without a server | The chat box calls the OpenRouter API from the browser. | [ADR-0007](../04-adr/0007-call-the-ai-chat-api-from-the-browser.md) |
| Keep reasons next to the code | Architecture Decision Records in MADR format. | [ADR-0001](../04-adr/0001-use-markdown-architectural-decision-records.md) |

## How the strategy meets the quality goals

- **Learnability:** each folder is small and uses one framework. See [§1](01-introduction-and-goals.md).
- **Runnability:** each project has its own scripts. The commands are in [§7](07-deployment-view.md).
- **Full-stack wiring:** the Vite proxy forwards `/api` to the backend. See [§6](06-runtime-view.md).
- **Backend baseline:** `helmet()` and CORS are set in the bootstrap code. See [§8](08-crosscutting-concepts.md).
- **Secrets:** the strategy does not yet meet this goal. The database passwords are in code and the AI key is in the browser bundle. See [§11](11-risks-and-technical-debt.md).

**Evidence:** `ARCHITECTURE.md`, `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/main.ts`, `my-app/src/components/ChatBox.js`, and the ADR files listed above
