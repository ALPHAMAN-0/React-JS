# 3. Context and scope

## Business context

The repo has no users of its own. Its users are the repo owner, who learns
from it, and any reviewer of the full-stack exercise. No business process,
customer or service level is defined in the repo.

## Technical context

The only runtime interactions are inside the full-stack exercise. The
static pages and CRA apps run fully in the browser. `my-app` also calls an
external AI API, and the CRA apps load CSS and JavaScript from public CDNs.

```mermaid
flowchart LR
  dev["Developer or learner"]
  browser["Web browser"]
  vite["Vite dev server on port 3000"]
  nest["NestJS API on port 3001"]
  mysql["MySQL 8.0 in Docker on port 3306"]
  openrouter["OpenRouter chat API"]
  cdn["Public CDNs for Bootstrap and Font Awesome"]

  dev -->|"runs npm and docker commands"| vite
  dev -->|"runs npm and docker commands"| nest
  browser -->|"HTTP to /api"| vite
  vite -->|"proxies /api"| nest
  nest -->|"TypeORM connection"| mysql
  browser -->|"my-app AI chat, HTTPS"| openrouter
  browser -->|"loads CSS and JS"| cdn
```

## External interfaces

| Interface | Direction | Used by | Source |
|-----------|-----------|---------|--------|
| HTTP API under the api prefix (three demo routes) | Browser to backend, through the Vite proxy | `Jubayer task/src/App.tsx` | `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/app.controller.ts` |
| MySQL protocol, port 3306 | Backend to database | TypeORM | `Jubayer task/server/src/app.module.ts` |
| OpenRouter chat completions over HTTPS | Browser to external API | `my-app` chat box | `my-app/src/components/ChatBox.js` |
| CDN assets (Bootstrap, Font Awesome, a QR script) | Browser to CDN | `my-app` page shell | `my-app/public/index.html` |

## Scope

In scope: the code, config and docs in this repo. Out of scope: a production
hosting setup (none is defined), CI pipelines (none found), and the
external AI service itself.
