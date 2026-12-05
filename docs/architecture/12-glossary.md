# 12. Glossary

| Term | Meaning in this repo |
|------|----------------------|
| ADR | Architecture Decision Record. A short note on one decision. See [adr/](../adr/README.md). |
| arc42 | The template used for the architecture docs in this folder. |
| CORS | Cross-Origin Resource Sharing. The backend enables it so browsers can call the API. |
| Create React App (CRA) | A scaffold that builds React apps with react-scripts. Used by `my-app`, `todolist` and `portal.aiub`. |
| Collection | The repo as a whole: separate practice projects, not one application. |
| CDN | Content delivery network. The `my-app` page loads Bootstrap and Font Awesome from CDNs. |
| Docker Compose | A tool that starts the database container from `Jubayer task/db/docker-compose.yml`. |
| Helmet | A Node package that sets HTTP security headers. Used in the backend bootstrap. |
| Mermaid | A text format for diagrams. The diagrams in these docs use Mermaid. |
| MySQL | The relational database used by the full-stack exercise. Version 8.0 in the compose file. |
| murmur | The brief's name for a short post, like a tweet. Not built in the code. |
| NestJS | A Node.js framework for the backend. Uses modules, controllers and services. |
| OpenRouter | The external AI API that `my-app` calls from the browser. |
| Proxy (dev) | The Vite setting that forwards `/api` requests to the backend on port 3001. |
| QR code | A square image that stores text. `my-app` makes one from the shared text. |
| RTM | Requirements traceability matrix. See [the matrix](../requirements/traceability-matrix.md). |
| synchronize | A TypeORM option that changes the database schema to match the entities on start. |
| TypeORM | The object-relational mapper used by the backend. |
| Vite | A build tool and dev server used by the full-stack frontend. |
