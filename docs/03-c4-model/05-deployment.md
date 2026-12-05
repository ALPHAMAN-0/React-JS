# C4 Deployment: development setup

The repository has no production hosting. No deployment file, hosting config, CI workflow or app
Dockerfile exists. This diagram shows how the full-stack exercise runs on a developer machine.
Production hosting is unknown.

```mermaid
flowchart TB
    subgraph devmachine ["Developer machine [Deployment node: macOS, Linux or Windows]"]
        subgraph dockerNode ["Docker [Deployment node: Docker Engine]"]
            dbI[("<b>MySQL Database</b><br/>[Container: MySQL 8.0]<br/>Port 3306 published to the host")]
        end
        subgraph nodeNode ["Node.js processes [Deployment node: npm scripts]"]
            apiI["<b>Demo API</b><br/>[Container: NestJS 10]<br/>npm run start:dev, port 3001"]
            feI["<b>Full-stack Frontend</b><br/>[Container: Vite dev server]<br/>npm run dev, port 3000"]
        end
    end
    browserI(["<b>Learner</b><br/>[Person]<br/>Browser"])

    browserI -->|"Opens http://localhost:3000<br/>[HTTP]"| feI
    feI -->|"Proxies /api to port 3001<br/>[HTTP]"| apiI
    apiI -->|"Connects with the settings in app.module.ts<br/>[MySQL protocol, port 3306]"| dbI

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    class browserI c4person
    class apiI,feI,dbI c4container
    style devmachine fill:none,stroke:#444444
    style dockerNode fill:none,stroke:#444444
    style nodeNode fill:none,stroke:#444444
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Developer machine | Deployment node | Any machine with Node.js and Docker | Runs everything in this diagram. |
| Docker container | Deployment node | Docker Compose, service `test` | Runs the MySQL 8.0 image from `Jubayer task/db/docker-compose.yml`. |
| Node.js processes | Deployment node | npm scripts | Run the Demo API and the Vite dev server. |
| Demo API | Container instance | NestJS 10 | Listens on port 3001 in development. `npm run start:prod` runs the compiled file in `Jubayer task/server/dist`. |
| Full-stack Frontend | Container instance | Vite 5 | Serves the app on port 3000 in development. `npm start` runs `vite preview`. |
| MySQL Database | Container instance | MySQL 8.0 | Port 3306 published to the host. Data is kept in a git-ignored folder. |

The React practice apps (`my-app`, `todolist`, `portal.aiub`) run the same way with `npm start` on
port 3000, one at a time. Their production build is `npm run build`. The repository does not say
where a build is served.

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Learner | Full-stack Frontend | Opens the app in a browser | HTTP, port 3000 |
| Full-stack Frontend | Demo API | Proxies `/api` in development | HTTP, port 3001 |
| Demo API | MySQL Database | Opens the TypeORM connection | MySQL protocol, port 3306 |

**Evidence:** `Jubayer task/db/docker-compose.yml`, `Jubayer task/db/docker/Dockerfile`, `Jubayer task/src/vite.config.ts`, `Jubayer task/src/package.json`, `Jubayer task/server/package.json`, `Jubayer task/README.md`
