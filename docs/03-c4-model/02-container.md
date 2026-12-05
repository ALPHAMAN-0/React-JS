# C4 Level 2: Container, React-JS Practice Collection

This diagram zooms into the collection. Each container is a separate app that runs on its own.
Static Pages and Starter Apps need no server. The full-stack exercise has three containers:
the Full-stack Frontend, the Demo API and the MySQL Database. Only the database is a container
image; the other containers run as Node processes on the developer machine.

```mermaid
flowchart TB
    learner(["<b>Learner</b><br/>[Person]"])
    reviewer(["<b>Reviewer</b><br/>[Person]"])
    openrouter["<b>OpenRouter Chat API</b><br/>[External System]"]
    cdns["<b>Public CDNs</b><br/>[External System]"]

    subgraph boundary ["React-JS Practice Collection [Software System]"]
        staticpages["<b>Static Pages</b><br/>[Container: HTML and JavaScript]<br/>Plain demos with no build step"]
        myapp["<b>My App</b><br/>[Container: React 19, Create React App]<br/>Text tool, QR generator, theme and AI chat"]
        starter["<b>Starter Apps</b><br/>[Container: React 19, Create React App]<br/>Default starter screens for todolist and portal.aiub"]
        fe["<b>Full-stack Frontend</b><br/>[Container: React 19, Vite 5, TypeScript]<br/>Calls the demo API and shows the JSON reply"]
        api["<b>Demo API</b><br/>[Container: NestJS 10, Node.js]<br/>Three demo routes, helmet and CORS on port 3001"]
        db[("<b>MySQL Database</b><br/>[Container: MySQL 8.0 in Docker]<br/>Test database on port 3306")]
    end

    learner -->|"Uses the pages in a browser<br/>[HTML, HTTP]"| staticpages
    learner -->|"Uses the React apps in a browser<br/>[HTTP]"| myapp
    learner -->|"Uses the React apps in a browser<br/>[HTTP]"| starter
    reviewer -->|"Runs and checks the exercise in a browser<br/>[HTTP on port 3000]"| fe
    fe -->|"Calls /api routes, proxied in development<br/>[HTTP, JSON]"| api
    api -->|"Reads and writes data using<br/>[MySQL protocol, port 3306]"| db
    myapp -->|"Sends chat messages using<br/>[HTTPS, JSON]"| openrouter
    myapp -->|"Loads CSS and JavaScript using<br/>[HTTPS]"| cdns

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class learner,reviewer c4person
    class staticpages,myapp,starter,fe,api c4container
    class db c4container
    class openrouter,cdns c4external
    style boundary fill:none,stroke:#444444,stroke-dasharray:5 5
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Static Pages | Container | HTML, JavaScript | `HTML/index.html` (rate-limiter and queue demo), `JS Refresher/index.html`, and `portal.aiub/index.html` (a login page not wired to the React app). |
| My App | Container | React 19, react-scripts 5.0.1 | Text tool, QR generator, dark and light theme, and a chat box. Source in `my-app/`. |
| Starter Apps | Container | React 19, react-scripts 5.0.1 | `todolist/` and `portal.aiub/`. Both show the default Create React App screen. |
| Full-stack Frontend | Container | React 19, Vite 5, TypeScript 5 | One screen that posts to `/api/postTest` on load and shows the JSON. Source in `Jubayer task/src/`. |
| Demo API | Container | NestJS 10, Express platform, TypeORM | Three demo routes and a TypeORM connection. Listens on port 3001. Source in `Jubayer task/server/src/`. |
| MySQL Database | Container (data store) | MySQL 8.0 image | Local database `test`, with a seed table `test`. Source in `Jubayer task/db/`. |
| OpenRouter Chat API | External system | HTTPS JSON API | AI chat completions. |
| Public CDNs | External system | jsDelivr, cdnjs | Bootstrap 5.3.8, Font Awesome 6.5.1 and a QR script. |

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Learner | Static Pages | Opens the HTML files in a browser | HTML |
| Learner | My App | Uses the text tool, QR generator and chat | HTTP, browser |
| Learner | Starter Apps | Opens the starter screens | HTTP, browser |
| Reviewer | Full-stack Frontend | Runs the exercise and checks the features | HTTP on port 3000 |
| Full-stack Frontend | Demo API | Calls the `/api` routes. The Vite dev server proxies them to port 3001. | HTTP, JSON |
| Demo API | MySQL Database | Opens a TypeORM connection. No route reads or writes data yet. | MySQL protocol, port 3306 |
| My App | OpenRouter Chat API | Sends chat messages and history from the browser | HTTPS, JSON, bearer key from `REACT_APP_OPENROUTER_API_KEY` |
| My App | Public CDNs | Loads the page's CSS and JavaScript | HTTPS |

Starter Apps and Static Pages load no external service in their code. `portal.aiub/index.html` links
two images that the repository does not contain.

**Evidence:** `HTML/index.html`, `JS Refresher/index.html`, `portal.aiub/index.html`, `my-app/src/App.js`, `my-app/public/index.html`, `todolist/src/App.js`, `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/main.ts`, `Jubayer task/server/src/app.module.ts`, `Jubayer task/db/docker-compose.yml`
