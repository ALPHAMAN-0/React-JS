# 12. Glossary

Terms are sorted A to Z. Project names are the ones used in the repository.

| Term | Definition |
|------|------------|
| ADR | Architecture Decision Record. A short record of one decision. See [04-adr](../04-adr/README.md). |
| arc42 | The 12-section template used for the architecture docs in this folder. |
| C4 model | A set of diagrams at four zoom levels: context, container, component and code. See [03-c4-model](../03-c4-model/README.md). |
| Chat Box | The AI chat panel in My App. It calls the OpenRouter API. |
| Container (C4) | A part that runs or stores data on its own, such as a web app, an API or a database. It is not the same as a Docker container. |
| Create React App (CRA) | An older tool that built React apps with `react-scripts`. `my-app`, `todolist` and `portal.aiub` used it until 2026-12-27. |
| CORS | Cross-Origin Resource Sharing. The Demo API enables it so that browsers can call it. |
| Demo API | The NestJS backend in `Jubayer task/server`, with three demo routes on port 3001. |
| Docker Compose | The tool that starts the MySQL container from `Jubayer task/db/docker-compose.yml`. |
| Full-stack Frontend | The Vite and React app in `Jubayer task/src`. |
| Helmet | A Node package that sets HTTP security headers. The Demo API uses it. |
| Learner | The repository owner, who studies the projects. A role, not a person. |
| Mermaid | A text format for diagrams. The diagrams in these docs use it, and it renders on GitHub. |
| MADR | Markdown Architectural Decision Records, the format of the ADRs in this repository. |
| murmur | The brief's name for a short post, like a tweet. Not built in the code. |
| My App | The React app in `my-app`, with the text tool, QR generator, theme and chat box. |
| MySQL | The relational database used by the full-stack exercise. Version 8.0 in the compose file. |
| NestJS | A Node.js framework for the backend. It uses modules, controllers and services. |
| OpenRouter | The external AI API that the chat box calls from the browser. |
| Proxy (dev) | The Vite setting that forwards `/api` requests to the Demo API on port 3001. |
| QR code | A square image that stores text. My App makes one from the shared text. |
| Reviewer | The evaluator of the full-stack exercise. A role, not a person. |
| RTM | Requirements traceability matrix. See [05-rtm](../05-rtm/README.md). |
| Starter Apps | The `todolist` and `portal.aiub` projects. Both still show the default React starter screen. |
| synchronize | A TypeORM option that changes the database schema to match the entities on start. |
| TypeORM | The object-relational mapper used by the Demo API. |
| Vite | The build tool and dev server used by the Full-stack Frontend. |

**Evidence:** `README.md`, `Jubayer task/README.md`, `my-app/src/components/ChatBox.jsx`, `Jubayer task/server/src/app.module.ts`
