# C4 Level 3: Component, inside the containers that have structure

Two containers have enough internal structure to diagram: My App and the Demo API. The other
containers are small. Static Pages and Starter Apps have no component diagram: each is one page
or the default starter screen. The Full-stack Frontend has no component diagram: it is one screen
and one proxy setting, which Level 2 and [arc42 §5](../02-arc42/05-building-block-view.md) cover.

## My App

```mermaid
flowchart TB
    browser(["<b>Learner</b><br/>[Person]"])
    openrouter["<b>OpenRouter Chat API</b><br/>[External System]"]

    subgraph myappBoundary ["My App [Container: React 19]"]
        shell["<b>App Shell</b><br/>[Component: React]<br/>Routes, dark or light state and chat toggle<br/>(src/App.jsx)"]
        navbar["<b>Navbar</b><br/>[Component: React, Bootstrap]<br/>Links, Features menu and theme toggle<br/>(src/components/Navbar.jsx)"]
        textTool["<b>Text Tool</b><br/>[Component: React]<br/>Text area and a capitalize-words button<br/>(src/components/Text.jsx)"]
        qr["<b>QR Generator</b><br/>[Component: qrcode library]<br/>Makes a QR image from the shared text<br/>(src/components/QrGenerator.jsx)"]
        chat["<b>Chat Box</b><br/>[Component: React, fetch]<br/>Sends messages and shows replies<br/>(src/components/ChatBox.jsx)"]
    end

    browser -->|"Uses the page<br/>[HTTP]"| shell
    shell -->|"Renders the navigation bar<br/>[React props]"| navbar
    shell -->|"Renders the Home route<br/>[React props]"| textTool
    shell -->|"Renders the QR route with the shared text<br/>[React props]"| qr
    shell -->|"Opens and closes<br/>[React props]"| chat
    chat -->|"Sends chat completion requests using<br/>[HTTPS, JSON]"| openrouter

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class browser c4person
    class shell,navbar,textTool,qr,chat c4component
    class openrouter c4external
    style myappBoundary fill:none,stroke:#444444,stroke-dasharray:5 5
```

### Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| App Shell | Component | React, react-router-dom 7 | Holds the shared text and the theme state. Defines the `/` and `/qr-generator` routes. Source: `my-app/src/App.jsx`. |
| Navbar | Component | React, Bootstrap | Links to Home and QR Generator, a Features dropdown and the theme toggle. The Features links all point to `/`. Source: `my-app/src/components/Navbar.jsx`. |
| Text Tool | Component | React | A text area and a button that capitalizes the first letter of each word. Source: `my-app/src/components/Text.jsx`. |
| QR Generator | Component | qrcode 1.5 (npm package) | Renders a QR image of the shared text with `QRCode.toDataURL`. Source: `my-app/src/components/QrGenerator.jsx`. |
| Chat Box | Component | React, fetch | Keeps the message list and the conversation history, and calls the OpenRouter API. Source: `my-app/src/components/ChatBox.jsx`. |

### Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Learner | App Shell | Uses the page | HTTP |
| App Shell | Navbar | Renders the navigation bar and passes the theme | React props |
| App Shell | Text Tool | Renders the Home route with the shared text | React props |
| App Shell | QR Generator | Renders the QR route with the shared text | React props |
| App Shell | Chat Box | Opens and closes the chat panel | React props |
| Chat Box | OpenRouter Chat API | Sends the model name, messages and history | HTTPS, JSON |

## Demo API

```mermaid
flowchart TB
    nest["<b>NestJS runtime</b><br/>[Container: Node.js]<br/>Starts the app and listens on port 3001"]
    fe["<b>Full-stack Frontend</b><br/>[Container: React, Vite]"]
    db[("<b>MySQL Database</b><br/>[Container: MySQL 8.0]")]

    subgraph apiBoundary ["Demo API [Container: NestJS 11]"]
        bootstrap["<b>Bootstrap</b><br/>[Component: main.ts]<br/>Creates the app, sets helmet and CORS, listens on 3001"]
        module["<b>App Module</b><br/>[Component: TypeORM module]<br/>Connects to MySQL and registers the User entity"]
        controller["<b>App Controller</b><br/>[Component: NestJS controller]<br/>Three routes: GET hello, GET getTest, POST postTest"]
        service["<b>App Service</b><br/>[Component: NestJS provider]<br/>Returns a fixed greeting"]
        entity["<b>User Entity</b><br/>[Component: TypeORM entity]<br/>Table shape: id, name, email, isActive"]
    end

    fe -->|"Calls /api routes using<br/>[HTTP, JSON]"| controller
    nest -->|"Starts the application<br/>[Node.js]"| bootstrap
    bootstrap -->|"Creates the application from<br/>[NestFactory]"| module
    module -->|"Routes requests to<br/>[NestJS DI]"| controller
    controller -->|"Calls for the greeting<br/>[method call]"| service
    module -->|"Maps the table with<br/>[TypeORM]"| entity
    module -->|"Opens a connection using<br/>[MySQL protocol, port 3306]"| db

    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    class fe,db,nest c4container
    class bootstrap,module,controller,service,entity c4component
    style apiBoundary fill:none,stroke:#444444,stroke-dasharray:5 5
```

### Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Bootstrap | Component | `main.ts` | Creates the Nest app, applies `helmet()` and `enableCors()`, and listens on port 3001. Source: `Jubayer task/server/src/main.ts`. |
| App Module | Component | `@nestjs/typeorm` | Configures TypeORM for MySQL with `synchronize: true`, and registers the User entity. Source: `Jubayer task/server/src/app.module.ts`. |
| App Controller | Component | NestJS controller | `GET /api/hello`, `GET /api/getTest` (echoes the query) and `POST /api/postTest` (returns a fixed object). Inputs are typed `any`. Source: `Jubayer task/server/src/app.controller.ts`. |
| App Service | Component | NestJS provider | Returns the string `Hello World!`. Source: `Jubayer task/server/src/app.service.ts`. |
| User Entity | Component | TypeORM entity | Defines the `user` table: id, name, email and an active flag. Source: `Jubayer task/server/src/entities/user.entity.ts`. |

### Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Bootstrap | App Module | Creates the application | NestFactory |
| App Module | App Controller | Registers the controller | NestJS dependency injection |
| App Controller | App Service | Asks for the greeting | Method call |
| App Module | User Entity | Registers the entity | TypeORM |
| App Module | MySQL Database | Opens the connection on start | MySQL protocol, port 3306 |

The `.js` files beside the `.ts` files in `Jubayer task/server/src` are compiled output kept in the source
folder. The build writes to `Jubayer task/server/dist`. They are not part of this diagram. See
[arc42 §5](../02-arc42/05-building-block-view.md) and R-06 in [arc42 §11](../02-arc42/11-risks-and-technical-debt.md).

**Evidence:** `my-app/src/App.jsx`, `my-app/src/components/*.jsx`, `Jubayer task/server/src/*.ts`, `Jubayer task/server/src/entities/user.entity.ts`
