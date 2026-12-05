# 5. Building block view

## Level 1: the repo as a collection

The repo has no single application. Level 1 shows the groups of practice
projects, and how the full-stack group connects.

```mermaid
flowchart TD
  subgraph static["Static pages, no build"]
    html["HTML demo"]
    jsr["JS Refresher"]
    portalhtml["portal.aiub login page"]
  end
  subgraph cra["Create React App practice apps"]
    myapp["my-app"]
    todo["todolist"]
    portal["portal.aiub"]
  end
  subgraph fullstack["Jubayer task full-stack exercise"]
    fe["Frontend, Vite and React"]
    be["Backend, NestJS"]
    db["Database, MySQL in Docker"]
  end
  fe -->|"/api over HTTP"| be
  be -->|"TypeORM"| db
```

Not present: the `MCQ Practice` folder named in the root README. It has no
files in this repo.

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| Static pages | Plain HTML and JavaScript demos | `HTML`, `JS Refresher`, `portal.aiub/index.html` |
| CRA practice apps | Separate React apps, each with its own manifest | `my-app`, `todolist`, `portal.aiub` |
| Full-stack frontend | Calls the API and shows the result | `Jubayer task/src` |
| Full-stack backend | Demo API with three routes | `Jubayer task/server` |
| Database | Local MySQL with sample SQL | `Jubayer task/db` |

## Level 2: my-app

`my-app` is the largest CRA app. It has a shell, a text tool, a QR generator
and a chat box.

```mermaid
flowchart TD
  index["index.js entry"]
  app["App.js router and theme state"]
  nav["Navbar.js"]
  text["Text.js text tool"]
  qr["QrGenerator.js"]
  chat["ChatBox.js AI chat"]
  index --> app
  app --> nav
  app --> text
  app --> qr
  app --> chat
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| Entry | Mounts React in strict mode and calls `reportWebVitals` (no handler is passed, so it does nothing) | `my-app/src/index.js` |
| App shell | Routes for Home and QR generator, dark or light state, chat toggle | `my-app/src/App.js` |
| Navbar | Links, a feature dropdown with placeholder links, theme toggle | `my-app/src/components/Navbar.js` |
| Text tool | Text area and a button that capitalizes words | `my-app/src/components/Text.js` |
| QR generator | Renders a QR image for the shared text | `my-app/src/components/QrGenerator.js` |
| Chat box | Sends chat messages to an external AI API | `my-app/src/components/ChatBox.js` |

## Level 2: Jubayer task

```mermaid
flowchart TD
  subgraph frontend["Jubayer task/src"]
    main["main.tsx"]
    appTsx["App.tsx fetches data"]
    viteCfg["vite.config.ts proxy"]
  end
  subgraph backend["Jubayer task/server/src"]
    mainTs["main.ts bootstrap"]
    module["app.module.ts TypeORM setup"]
    ctrl["app.controller.ts routes"]
    svc["app.service.ts"]
    ent["entities/user.entity.ts"]
  end
  subgraph dbblock["Jubayer task/db"]
    compose["docker-compose.yml"]
    sql["init_db/test.sql"]
  end
  main --> appTsx
  appTsx -->|"POST to /api"| viteCfg
  viteCfg -->|"proxy to port 3001"| mainTs
  mainTs --> module
  module --> ctrl
  ctrl --> svc
  module --> ent
  module -->|"port 3306"| compose
  compose --> sql
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| Frontend entry | Renders `App` into the page | `Jubayer task/src/main.tsx` |
| Frontend view | One screen that shows the JSON from the API | `Jubayer task/src/App.tsx` |
| Dev proxy | Forwards the api prefix to port 3001 | `Jubayer task/src/vite.config.ts` |
| Bootstrap | Sets helmet and CORS, listens on port 3001 | `Jubayer task/server/src/main.ts` |
| Module | Configures TypeORM for MySQL and registers the User entity | `Jubayer task/server/src/app.module.ts` |
| Controller | Three demo routes | `Jubayer task/server/src/app.controller.ts` |
| Service | Returns a fixed greeting | `Jubayer task/server/src/app.service.ts` |
| Entity | User table shape: id, name, email, isActive | `Jubayer task/server/src/entities/user.entity.ts` |
| Database | Local MySQL 8.0 service | `Jubayer task/db/docker-compose.yml` |
| Seed | Creates a `test` table with ten rows | `Jubayer task/db/init_db/test.sql` |

The `.js` files next to the `.ts` files in `Jubayer task/server/src` look like
compiled output left in the source folder (inferred). The `.ts` files are the
source of truth, and the build writes to `Jubayer task/server/dist`. See
[§11](11-risks-and-technical-debt.md).
