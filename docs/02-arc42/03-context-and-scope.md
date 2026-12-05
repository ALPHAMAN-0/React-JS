# 3. Context and scope

This section names the people and systems around the repository. The diagrams are in the C4 model:
[C4 Level 1: System Context](../03-c4-model/01-system-context.md) and [C4 Level 2: Container](../03-c4-model/02-container.md).

## Business context

| Actor | What it sends to the repository | What it gets back |
|-------|---------------------------------|-------------------|
| Learner (repository owner) | Commands to install and run each project, and code changes | The running practice app in a browser |
| Reviewer of the exercise | Commands to start the database, the backend and the frontend | The exercise features described in the brief |

The repository has no customers, no business process and no service level. The docs do not define any.

## Technical context

The only runtime interactions inside the repository are in the full-stack exercise. The static pages
and the Create React App projects run in the browser. Only `my-app` calls an external service: its chat
box calls the OpenRouter chat API, and its page shell loads CSS and JavaScript from public CDNs.

| Interface | Protocol / format | Channel | Used by | Source |
|-----------|-------------------|---------|---------|--------|
| `/api` routes (three demo routes) | HTTP, JSON | Browser to Demo API, through the Vite dev proxy | Full-stack Frontend | `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/app.controller.ts` |
| Database connection | MySQL protocol, port 3306 | Demo API to MySQL Database (settings in code) | Demo API | `Jubayer task/server/src/app.module.ts` |
| Chat completions | HTTPS, JSON, bearer key from `REACT_APP_OPENROUTER_API_KEY` | Browser to OpenRouter Chat API | My App (Chat Box) | `my-app/src/components/ChatBox.js` |
| CSS and JavaScript files | HTTPS | Browser to Public CDNs (jsDelivr, cdnjs), with integrity hashes | My App (page shell) | `my-app/public/index.html` |

Only the names of environment variables appear in this table, never their values.

## Scope

**In scope:** the code, config and docs in this repository.

**Out of scope:** a production hosting setup (none is defined), CI pipelines (none found), the external AI service, and the npm and Docker registries that the builds download from.

**Evidence:** `my-app/src/components/ChatBox.js`, `my-app/public/index.html`, `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/app.module.ts`, `Jubayer task/server/src/app.controller.ts`
