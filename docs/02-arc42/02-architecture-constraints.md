# 2. Architecture constraints

This section lists the limits that the code and config set. Versions come from the manifests.

## Technical constraints

| Constraint | Background / evidence |
|------------|-----------------------|
| Node.js is needed to run the React and NestJS projects. The root README asks for the latest v22 or v24, because the test tools of the practice apps (Vitest and jsdom) need it. The full-stack README says v20.x (R-11). | `README.md`, `Jubayer task/README.md` |
| The full-stack exercise must use NestJS, React and MySQL 8.x. | `Jubayer task/README.md` |
| The backend listens on port 3001. The frontend dev server listens on port 3000. | `Jubayer task/server/src/main.ts`, `Jubayer task/src/vite.config.ts` |
| The database listens on host port 3306, with database name `test`. | `Jubayer task/db/docker-compose.yml`, `Jubayer task/server/src/app.module.ts` |
| The database image is MySQL 8.0 (`mysql:8.0`). | `Jubayer task/db/docker/Dockerfile`, `Jubayer task/db/docker-compose.yml` |
| The three practice apps use Vite 8 and Vitest 5. Files with JSX end in `.jsx`. | `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json` |
| The React versions differ by project: `^19.0.0` (`Jubayer task/src`), `^19.1.1` (`my-app`), `^19.2.3` (`todolist`, `portal.aiub`). | The three `package.json` files |
| The full-stack frontend uses TypeScript in strict mode. | `Jubayer task/src/tsconfig.json` |
| The backend uses NestJS 11, TypeORM 0.3 and `mysql2`. | `Jubayer task/server/package.json` |
| The AI chat in `my-app` calls the OpenRouter API from the browser, and the model name is fixed in code (`deepseek/deepseek-chat`). | `my-app/src/components/ChatBox.jsx` |

## Organisational constraints

- Each project is independent. The root has no manifest, and no workspace ties the projects together. See [ADR-0002](../04-adr/0002-independent-projects-without-root-manifest.md).
- The projects are learning exercises. Some are default starter screens, and some are unfinished. The docs say so and do not claim finished features.
- The full-stack exercise follows a take-home brief (`Jubayer task/README.md`). Its feature list is the spec for the murmur requirements (FR-01 to FR-10, see [§10](10-quality-requirements.md)).
- No licence, deadline or hosting target is stated in the repository (none is in the root README). No hosting target is defined.

## Conventions

- Each folder has its own lock file. The full-stack folders have both `package-lock.json` and `yarn.lock` (R-10).
- Front-end source lives in `src/`. The practice apps put most code in `App.jsx`. Only `my-app` splits its UI into `my-app/src/components/`.
- The backend follows the NestJS CLI layout, with `nest-cli.json` and modules under `Jubayer task/server/src/`.
- Some backend comments are in Japanese, for example in `Jubayer task/server/src/main.ts`.
- The repository has no lint or format step in CI. Lint and format scripts exist only in the full-stack projects.

**Evidence:** `README.md`, `Jubayer task/README.md`, `Jubayer task/server/package.json`, `Jubayer task/src/package.json`, `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json`, `Jubayer task/db/docker-compose.yml`, `Jubayer task/server/src/main.ts`
