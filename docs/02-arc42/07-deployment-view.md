# 7. Deployment view

The repository has no hosting setup. It has no deployment config, no Vercel or Netlify file, no CI workflow
and no Dockerfile for the apps. Everything runs on a developer machine. The diagram is in
[C4 Deployment](../03-c4-model/05-deployment.md).

## Build and run commands

The commands come from each project's `package.json` scripts and the root README. They were not run to
write this page.

| Project | Build | Run for development | Run after build |
|---------|-------|---------------------|-----------------|
| `my-app` | `npm run build` (vite build, output in `build/`) | `npm start`, port 3000 | `npm run preview` shows the build on this machine |
| `todolist` | `npm run build` | `npm start`, port 3000 | `npm run preview` |
| `portal.aiub` | `npm run build` | `npm start`, port 3000 | `npm run preview` |
| `Jubayer task/src` | `npm run build` (vite build) | `npm run dev`, port 3000 | `npm start` runs `vite preview` |
| `Jubayer task/server` | `npm run build` (nest build) | `npm run start:dev`, port 3001 | `npm run start:prod` runs `node dist/main` |
| `Jubayer task/db` | Docker builds the image from `Jubayer task/db/docker/Dockerfile` | `docker-compose up -d` | Not applicable: the database runs as a container |

Run order for the full-stack exercise, from the root README and `Jubayer task/README.md`:

1. Start the database from `Jubayer task/db` with Docker Compose.
2. Start the backend from `Jubayer task/server` with `npm run start:dev`.
3. Start the frontend from `Jubayer task/src` with `npm run dev`.

Node.js is required. The root README asks for the latest v22 or v24, and the full-stack README says v20.x (R-11).

## Environments

Only the development environment is visible. The three ports (3000, 3001, 3306) are fixed in code. No
staging or production environment is defined.

## Configuration

| Environment variable | Purpose | Required |
|----------------------|---------|----------|
| `REACT_APP_OPENROUTER_API_KEY` | The OpenRouter key for the chat box in `my-app`. Vite puts it into the browser bundle at build time, because `my-app/vite.config.js` sets `envPrefix` to `REACT_APP_` (R-01). | Only for the chat box |

The database settings are not in environment variables. `Jubayer task/server/src/app.module.ts` sets the
host, port, user, password and database name. `Jubayer task/db/docker-compose.yml` sets the matching MySQL
root, user and database values. Move these to environment variables and a git-ignored `.env` file before
any shared use (R-02). The values are not written in these docs.

## Docker files

- `Jubayer task/db/docker-compose.yml`: one service named `test`, built from `Jubayer task/db/docker`. It
  mounts `Jubayer task/db/init_db` for first-run SQL and `Jubayer task/db/conf/my.cnf` for character set
  settings. The database files go to `Jubayer task/db/data`, which is git-ignored. The service publishes
  port 3306 and sets `seccomp:unconfined` (R-05).
- `Jubayer task/db/docker/Dockerfile`: starts from `mysql:8.0`, exposes port 3306 and runs `mysqld`. It sets
  no credentials.

No Dockerfile exists for the backend, the frontend or the practice apps.

**Evidence:** `Jubayer task/db/docker-compose.yml`, `Jubayer task/db/docker/Dockerfile`, `Jubayer task/db/.gitignore`, `Jubayer task/server/package.json`, `Jubayer task/src/package.json`, `my-app/package.json`, `my-app/src/components/ChatBox.jsx`, `README.md`, `Jubayer task/README.md`
