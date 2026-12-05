# 8. Crosscutting concepts

## Authentication and authorization

Not applicable: the backend has no login, sessions or guards. The brief lists
user authentication as optional, and it is not built. See
[FR-10](../requirements/traceability-matrix.md).

## Input validation

The controller methods take `any` for the query and body. No DTO classes, no
`ValidationPipe` and no `class-validator` decorators are used, although
`class-validator` is in the backend dependencies. Request data is not checked.
Source: `Jubayer task/server/src/app.controller.ts`,
`Jubayer task/server/package.json`.

## Security headers and CORS

The backend calls `helmet()` and enables CORS in the bootstrap code.
Source: `Jubayer task/server/src/main.ts`. The compiled `main.js` in the
source folder calls the `cors` package directly instead of `enableCors()`.
That file is not used by the build (see [§5](05-building-block-view.md)).

## Error handling

- The frontend catches failed requests and logs them to the console. See `Jubayer task/src/App.tsx`.
- The chat box catches failed AI requests and shows the error text in the chat. See `my-app/src/components/ChatBox.js`.
- The backend has no custom exception filter. Nest's default error responses apply.

## Logging

Only `console.log` and `console.error` calls are used, with no logging library. Several practice components log on every change, for example
`my-app/src/components/Text.js`.

## Persistence

- TypeORM is set up for MySQL in `Jubayer task/server/src/app.module.ts`.
- One entity exists: `User`, in `Jubayer task/server/src/entities/user.entity.ts`. It has id, name, email and an active flag.
- No controller or service uses a repository. The `User` table is only created or changed on start.
- `synchronize` is set to true. TypeORM changes the schema to match the entities on each start. This is for development only (see [§11](11-risks-and-technical-debt.md)).
- The MySQL seed file `Jubayer task/db/init_db/test.sql` creates a different table, named `test`.

## Configuration

- Backend port 3001 and the database settings are fixed in code.
- The frontend dev server port 3000 and the `/api` proxy are in `Jubayer task/src/vite.config.ts`.
- The only environment variable used in code is `REACT_APP_OPENROUTER_API_KEY`, read by `my-app`.

## Styling and UI

- `my-app` loads Bootstrap 5.3.8 and Font Awesome 6.5.1 from public CDNs, with integrity hashes. See `my-app/public/index.html`.
- Other projects use their own CSS files, such as `portal.aiub/style.css` and `Jubayer task/src/index.css`.

## Internationalization

Not applicable: all user-facing text is in English in the code. The backend
bootstrap has comments in Japanese.

## Testing

- Each CRA app has an `App.test.js` smoke test, written by the Create React App template.
- The backend has a Jest config with a spec pattern and no spec files.
- The Vite frontend has a Jest config that refers to Vue and Nuxt tooling, and no test files.
- See [§10](10-quality-requirements.md) and the [traceability matrix](../requirements/traceability-matrix.md).
