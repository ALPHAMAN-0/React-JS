# 7. Deployment view

The repo has no hosting setup. No deployment config, Vercel file, CI workflow
or app Dockerfile was found. Everything below runs on a developer machine.

## Build and run commands

| Project | Build | Run for development | Run after build |
|---------|-------|---------------------|-----------------|
| `my-app` | `npm run build` (react-scripts) | `npm start` on port 3000 | Serve the build output folder with any static server (not defined in the repo) |
| `todolist` | `npm run build` | `npm start` | Not defined |
| `portal.aiub` | `npm run build` | `npm start` | Not defined |
| `Jubayer task/src` | `npm run build` (vite build) | `npm run dev` on port 3000 | `npm start` runs `vite preview` |
| `Jubayer task/server` | `npm run build` (nest build) | `npm run start:dev` on port 3001 | `npm run start:prod` runs node on the compiled main file in the dist folder |
| `Jubayer task/db` | Docker builds the image from the Dockerfile in `Jubayer task/db/docker` | `docker-compose up -d` | Not applicable: the database runs as a container |

Run order for the full-stack exercise, from the root README:

1. Start the database from `Jubayer task/db` with Docker Compose.
2. Start the backend from `Jubayer task/server` with `npm run start:dev`.
3. Start the frontend from `Jubayer task/src` with `npm run dev`.

## Deployment diagram (development)

```mermaid
flowchart TD
  host["Developer machine"]
  docker["Docker container, mysql 8.0"]
  nodeBack["Node process, NestJS, port 3001"]
  nodeFront["Node process, Vite, port 3000"]
  browser["Browser"]

  host --> docker
  host --> nodeBack
  host --> nodeFront
  browser -->|"port 3000"| nodeFront
  nodeFront -->|"proxy /api to port 3001"| nodeBack
  nodeBack -->|"port 3306"| docker
```

## Configuration

The code reads one environment variable. Its value is not in the repo, and the
name is all that is written here.

| Name | Read by | Notes |
|------|---------|-------|
| `REACT_APP_OPENROUTER_API_KEY` | `my-app/src/components/ChatBox.js` | Create React App puts this value into the browser bundle at build time. See [§11](11-risks-and-technical-debt.md). |

The database settings are in code, not in environment variables:
`Jubayer task/server/src/app.module.ts` sets the host, port, user, password and
database name. `Jubayer task/db/docker-compose.yml` sets the matching MySQL
root, user and database values. Move these values to environment variables
before any shared use.

## Docker files

- `Jubayer task/db/docker-compose.yml`: one service named `test`, built from `Jubayer task/db/docker`. It mounts `Jubayer task/db/init_db` for first-run SQL and `Jubayer task/db/conf/my.cnf` for character set settings. A data folder is mounted for database files and is ignored by git.
- `Jubayer task/db/docker/Dockerfile`: starts from `mysql:8.0`, exposes port 3306 and runs `mysqld`. The Dockerfile sets no database credentials.

No Dockerfile exists for the backend or frontend.
