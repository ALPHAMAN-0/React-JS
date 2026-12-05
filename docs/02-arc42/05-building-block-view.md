# 5. Building block view

The building blocks are the projects and their parts. The diagrams are in the C4 model:
[C4 Level 2: Container](../03-c4-model/02-container.md) for the blocks and
[C4 Level 3: Component](../03-c4-model/03-component.md) for the parts of My App and the Demo API.

## Level 1: the repository as a collection

The repository has no single application. It holds groups of practice projects. Only the full-stack
group has a backend and a database, and the three parts connect over HTTP and TypeORM.

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Static Pages | Plain HTML and JavaScript demos | `HTML/`, `JS Refresher/`, `portal.aiub/index.html` |
| My App | React app with a text tool, QR generator, theme and chat | `my-app/` |
| Starter Apps | Create React App starter screens | `todolist/`, `portal.aiub/` |
| Full-stack Frontend | Calls the API and shows the result | `Jubayer task/src/` |
| Demo API | Demo API with three routes | `Jubayer task/server/` |
| MySQL Database | Local MySQL with sample SQL | `Jubayer task/db/` |

The root README also lists an `MCQ Practice/` folder. It is not in the repository.

## Level 2: My App

My App is the largest Create React App project. It has an app shell, a navigation bar, a text tool, a QR
generator and a chat box. See [C4 Level 3: My App](../03-c4-model/03-component.md#my-app).

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Entry | Mounts React in strict mode and calls `reportWebVitals()` with no handler, so it does nothing | `my-app/src/index.js` |
| App Shell | Routes for Home and QR generator, dark or light state, chat toggle | `my-app/src/App.js` |
| Navbar | Links, a Features dropdown whose links all point to `/`, theme toggle | `my-app/src/components/Navbar.js` |
| Text Tool | Text area and a button that capitalizes the first letter of each word. The button says "Convert to Uppercase". | `my-app/src/components/Text.js` |
| QR Generator | Renders a QR image of the shared text | `my-app/src/components/QrGenerator.js` |
| Chat Box | Sends chat messages to the OpenRouter API and shows the replies | `my-app/src/components/ChatBox.js` |

## Level 2: Full-stack exercise

The full-stack exercise has three parts. See [C4 Level 3: Demo API](../03-c4-model/03-component.md#demo-api).

### Frontend (`Jubayer task/src`)

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Frontend entry | Renders `App` into the page in strict mode | `Jubayer task/src/main.tsx` |
| Frontend view | One screen that posts to `/api/postTest` on load and shows the JSON | `Jubayer task/src/App.tsx` |
| Dev proxy | Forwards `/api` to port 3001 | `Jubayer task/src/vite.config.ts` |

### Backend (`Jubayer task/server/src`)

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Bootstrap | Sets helmet and CORS, listens on port 3001 | `Jubayer task/server/src/main.ts` |
| Module | Configures TypeORM for MySQL and registers the User entity | `Jubayer task/server/src/app.module.ts` |
| Controller | Three demo routes | `Jubayer task/server/src/app.controller.ts` |
| Service | Returns a fixed greeting | `Jubayer task/server/src/app.service.ts` |
| Entity | The User table shape: id, name, email, isActive | `Jubayer task/server/src/entities/user.entity.ts` |

### Database (`Jubayer task/db`)

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Database | Local MySQL 8.0 service | `Jubayer task/db/docker-compose.yml` |
| Seed | Creates a `test` table with ten rows on first start | `Jubayer task/db/init_db/test.sql` |

## Important interfaces

- The browser to the Demo API, through the `/api` proxy (see [§3](03-context-and-scope.md)).
- The Demo API to the MySQL Database, through TypeORM on port 3306.

The `.js` files beside the `.ts` files in `Jubayer task/server/src` (for example `main.js`) look like compiled output left in the source folder (inferred). The `.ts` files are the source. The build writes to `Jubayer task/server/dist`. The `dist` folder is committed too. See R-06 in [§11](11-risks-and-technical-debt.md).

**Evidence:** `my-app/src/`, `Jubayer task/src/`, `Jubayer task/server/src/`, `Jubayer task/db/`, `README.md`
