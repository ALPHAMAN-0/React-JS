# 8. Crosscutting concepts

These concepts apply across several blocks. Each one lists what the code does and where.

## Authentication and authorisation

Not applicable: the Demo API has no login, sessions or guards. User authentication is optional in the
brief and is not built (FR-10 in the [RTM](../05-rtm/README.md)).

## Input validation

The controller methods take `any` for the query and body. No DTO classes, no `ValidationPipe` and no
`class-validator` decorators are used, although `class-validator` is in the backend dependencies. Request
data is not checked (R-04).

Source: `Jubayer task/server/src/app.controller.ts`, `Jubayer task/server/package.json`.

## Security headers and CORS

`main.ts` calls `app.use(helmet())` and `app.enableCors()`. These are the only security measures in the
backend. The compiled `Jubayer task/server/src/main.js` calls the `cors` package directly, and it is not
the file the build uses (see [§5](05-building-block-view.md)).

Source: `Jubayer task/server/src/main.ts`.

## Secrets and configuration

- The Demo API reads no environment variables. Its database settings are in `app.module.ts`, and the
  compose file repeats them (R-02). Both files hold development passwords, and the docs do not copy them.
- The SQL seed file has a commented `ALTER USER` statement with a password. It is in the same folder.
- My App reads one environment variable: `REACT_APP_OPENROUTER_API_KEY`. Create React App puts its value into
  the browser bundle, so this variable must not hold a key that matters (R-01).
- Backend port 3001, the database settings and the frontend port 3000 are fixed in code and config.

Source: `Jubayer task/server/src/app.module.ts`, `Jubayer task/db/docker-compose.yml`, `Jubayer task/db/init_db/test.sql`, `my-app/src/components/ChatBox.js`, `Jubayer task/src/vite.config.ts`.

## Error handling

- The Full-stack Frontend catches failed requests and logs them with `console.error`. See `Jubayer task/src/App.tsx`.
- The Chat Box catches failed AI requests and shows the error text in the chat. See `my-app/src/components/ChatBox.js`.
- The backend has no custom exception filter. Nest's default error responses apply.

## Logging

Only `console.log` and `console.error` are used. No logging library is present. Several practice
components log on every change, for example `my-app/src/components/Text.js`.

## Persistence

- TypeORM is set up for MySQL in `Jubayer task/server/src/app.module.ts`.
- One entity exists: `User`, in `Jubayer task/server/src/entities/user.entity.ts`. See [C4 Level 4](../03-c4-model/04-code.md).
- No controller or service uses a repository, so no data is read or written yet.
- `synchronize` is set to true. TypeORM changes the schema to match the entities on each start. This is for
  development only (R-03).
- The MySQL seed file `Jubayer task/db/init_db/test.sql` creates a different table, named `test`.

## Styling and UI

- `my-app` loads Bootstrap 5.3.8 and Font Awesome 6.5.1 from public CDNs, with integrity hashes (`my-app/public/index.html`).
- The other projects use their own CSS files, for example `portal.aiub/style.css` and `Jubayer task/src/index.css`.
- The dark and light theme is a state in the App Shell, with a toggle in the Navbar.

## Internationalisation

Not applicable: all user-facing text is in English in the code. Some backend comments are in Japanese.

## Testing

- Each Create React App project has an `App.test.js` smoke test from the template. `todolist` and `portal.aiub` look for the text "Learn React", which their `App.js` renders. `my-app` looks for "learn react", which `my-app` does not render, so that test probably fails (R-08). None has been run.
- The Demo API has a Jest config with a spec pattern and no spec files.
- The full-stack frontend has a Jest config and ESLint config that refer to Vue and Nuxt, and no test files (R-09).
- Coverage: see the [RTM coverage summary](../05-rtm/README.md#coverage-summary).

**Evidence:** `Jubayer task/server/src/*.ts`, `Jubayer task/server/src/app.module.ts`, `Jubayer task/server/package.json`, `my-app/src/App.test.js`, `todolist/src/App.test.js`, `portal.aiub/src/App.test.js`, `Jubayer task/src/jest.config.js`, `Jubayer task/src/.eslintrc.js`, `my-app/src/components/ChatBox.js`, `my-app/src/components/Text.js`
