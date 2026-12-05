# 2. Architecture constraints

## Technical constraints

| Constraint | Source |
|------------|--------|
| Node.js is needed to run the React and NestJS projects. The root README says v16 or higher. `Jubayer task/README.md` says v20.x. The two statements conflict. | `README.md`, `Jubayer task/README.md` |
| The full-stack exercise must use NestJS, React and MySQL 8.x. | `Jubayer task/README.md` |
| The backend listens on port 3001. The frontend dev server listens on port 3000. | `Jubayer task/server/src/main.ts`, `Jubayer task/src/vite.config.ts` |
| The database listens on host port 3306 with database name `test`. | `Jubayer task/db/docker-compose.yml`, `Jubayer task/server/src/app.module.ts` |
| The database is MySQL 8.0, from the `mysql:8.0` image. | `Jubayer task/db/docker/Dockerfile`, `Jubayer task/db/docker-compose.yml` |
| The three CRA apps use react-scripts 5.0.1. | `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json` |
| The full-stack frontend uses TypeScript in strict mode. | `Jubayer task/src/tsconfig.json` |

## Organisational constraints

- Each project is independent. The root has no manifest, and no workspace ties the projects together. See [ADR-0002](../adr/0002-independent-projects-without-root-manifest.md).
- Projects are learning exercises. Some are default starter screens, and some are unfinished. Docs must say so and not claim finished features.
- The full-stack exercise follows a take-home brief. Its feature list is the spec for [§10](10-quality-requirements.md).

## Conventions

- Each folder has its own lockfile. Some full-stack folders have both `package-lock.json` and `yarn.lock`. See [§11](11-risks-and-technical-debt.md).
- Front-end source lives in `src`. CRA apps put most code in `App.js`. Only `my-app` splits its UI into `my-app/src/components`.
- The backend follows the NestJS CLI layout, with `nest-cli.json` and modules under `Jubayer task/server/src`.
- Comments in some backend code are in Japanese, for example in `Jubayer task/server/src/main.ts`.
