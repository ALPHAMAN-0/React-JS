# 11. Risks and technical debt

Each item was seen in the code or config. The mitigation is a suggestion, not
a decision. Where a risk is a secret, only the file and the kind of secret are
named here. The values are not written in the docs.

| ID | Risk or debt | Where seen | Suggested mitigation |
|----|--------------|------------|----------------------|
| R-01 | **Key in the browser.** `my-app` calls the OpenRouter API from the browser with a key read from `REACT_APP_OPENROUTER_API_KEY`. Create React App puts such values into the public bundle. | `my-app/src/components/ChatBox.js` | Move the AI call to a server route that holds the key. Revoke and rotate any key that has been built into a published bundle. |
| R-02 | **Hard-coded database credentials.** The backend and the compose file both set database passwords in code. These are local development defaults, but they are in a public repo. | `Jubayer task/server/src/app.module.ts` (kind: database user and password), `Jubayer task/db/docker-compose.yml` (kind: MySQL root and user passwords) | Read the values from environment variables, add a `.env.example` with placeholders, and keep a real `.env` out of git. |
| R-03 | **Schema sync on start.** `synchronize` is true, so TypeORM changes tables on each start. | `Jubayer task/server/src/app.module.ts` | Turn it off outside development and use migrations. |
| R-04 | **No input validation or auth.** Request bodies and queries are typed `any`. No guards exist. | `Jubayer task/server/src/app.controller.ts` | Add DTOs with `class-validator` and a `ValidationPipe` before adding writes. |
| R-05 | **Open database port.** The compose file publishes port 3306 to the host and turns off seccomp. | `Jubayer task/db/docker-compose.yml` | Bind the port to 127.0.0.1 and remove the seccomp override if it is not needed. |
| R-06 | **Compiled files in source folders.** `.js` files sit next to `.ts` files in `Jubayer task/server/src`, and the compiled output folder under the server is committed. One compiled file differs from the TypeScript (CORS call). | `Jubayer task/server/src/main.js`, `Jubayer task/server/src/app.controller.js`, `Jubayer task/server/dist/main.js` | Delete the stray `.js` files from `src` and ignore `dist` in git. |
| R-07 | **Docs that do not match the code.** The root README lists an `MCQ Practice` folder that is not in the repo. It calls `HTML` a basic React integration file, but it is a rate-limiter demo. `todolist` and `portal.aiub` are the default starter screen, not the todo list or portal the README names. | `README.md` | Update the README table to match the folders. |
| R-08 | **Smoke test likely fails.** `my-app/src/App.test.js` looks for "learn react" text, which `my-app` does not render (static reading, not run). | `my-app/src/App.test.js` | Replace the test with one that checks the real page, or delete it. |
| R-09 | **Leftover config from other frameworks.** The Vite project has ESLint config that names Nuxt, a Jest config that names Vue, and a README with Nuxt setup steps. | `Jubayer task/src/.eslintrc.js`, `Jubayer task/src/jest.config.js`, `Jubayer task/src/README.md` | Remove the unused config. Keep one ESLint setup. |
| R-10 | **Two lockfiles per project.** The backend and frontend keep both `package-lock.json` and `yarn.lock`. Installs may pick different versions. | `Jubayer task/server`, `Jubayer task/src` | Keep one package manager and one lockfile. |
| R-11 | **Conflicting Node version.** The root README says v16 or higher. The full-stack README says v20.x. | `README.md`, `Jubayer task/README.md` | Add an `engines` field or one version note. |
| R-12 | **Personal contact data in a public repo.** The exercise brief has the names of contacts and their email addresses. Their contact details are not copied into these docs. | `Jubayer task/README.md` | Remove the contact details from the public copy of the brief. |
| R-13 | **Agent-directed file in the repo.** `Instruction.md` gives instructions for an AI tool to write files. It is not used by the code. | `Instruction.md` | Review and remove it, or move it out of the repo. |
| R-14 | **Pop-up alerts in a demo.** The `JS Refresher` page calls `alert` on every document click and once after one second. This is a learning demo, not a fault. | `JS Refresher/index.html` | Note the behaviour in the page or remove the alerts. |
| R-15 | **Aging starter tool (inferred).** Create React App 5.0.1 is used by three apps. Its maintainers no longer recommend it (inferred from general project status, not from the repo). | `my-app/package.json`, `todolist/package.json`, `portal.aiub/package.json` | Plan a move to Vite in a new ADR when these apps are next changed. |

## Items seen but not risks

- `portal.aiub/index.html` links images that are not in the repo, `aiub_logo_92x92.png` and `captcha_placeholder.png`. It is a static page, not wired to the React app.
- The `my-app` page loads a QR code script from a CDN, and the comment says it is not used.
- The full-stack frontend page title is "Twitter Clone" and its heading is placeholder text.
