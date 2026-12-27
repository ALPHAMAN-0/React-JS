# 6. Runtime view

Four scenarios show how the code runs. Each one names its source files. The participants match the
C4 Level 2 and Level 3 names.

## Scenario 1: the frontend calls the demo API

The Full-stack Frontend posts to `/api/postTest` when the page loads. The Vite dev server forwards the call
to the Demo API, which returns a fixed object. The page shows the JSON inside a `pre` element.

Source: `Jubayer task/src/App.tsx`, `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/app.controller.ts`.

```mermaid
sequenceDiagram
  participant U as "Learner browser"
  participant V as "Full-stack Frontend, Vite dev server, port 3000"
  participant N as "Demo API, port 3001"
  U->>V: "POST /api/postTest on page load"
  V->>N: "Proxy the request, changeOrigin set"
  N->>N: "AppController.postTest returns a fixed object"
  N-->>V: "JSON body"
  V-->>U: "JSON body"
  U->>U: "Render the JSON inside a pre element"
```

Notable points: a failed request is logged with `console.error` and the page stays empty. The
Demo API checks nothing in the request body (see [§8](08-crosscutting-concepts.md)).

## Scenario 2: the backend starts

`main.ts` creates the Nest app, applies helmet and CORS, and listens on port 3001. The TypeORM module
opens a MySQL connection while the app is built. With `synchronize` set to true, TypeORM also changes
the schema to match the entities on start.

Source: `Jubayer task/server/src/main.ts`, `Jubayer task/server/src/app.module.ts`.

```mermaid
sequenceDiagram
  participant P as "Node process"
  participant M as "Bootstrap, main.ts"
  participant T as "App Module, TypeORM"
  participant D as "MySQL Database, port 3306"
  P->>M: "Run bootstrap"
  M->>T: "Create the Nest application"
  T->>D: "Open connection with the configured settings"
  T->>D: "Sync schema for the User entity"
  M->>M: "Apply helmet and enable CORS"
  M->>M: "Listen on port 3001"
  M-->>P: "Log a start message"
```

Notable points: the connection settings are in code, not in environment variables (R-02). No route
queries the database, so the connection is opened but no data is read.

## Scenario 3: the QR code generator

The text typed on the Home page is kept in the App Shell state. When the learner opens the QR page, the
QR Generator makes a data URL from that text with the `qrcode` package and shows it. If no text is
entered, it shows a short hint.

Source: `my-app/src/App.jsx`, `my-app/src/components/Text.jsx`, `my-app/src/components/QrGenerator.jsx`.

```mermaid
sequenceDiagram
  participant U as "Learner"
  participant A as "App Shell state"
  participant Q as "QR Generator"
  participant L as "qrcode package"
  U->>A: "Type text on the Home page"
  U->>Q: "Open the QR generator route"
  Q->>L: "toDataURL with the shared text"
  L-->>Q: "Data URL"
  Q-->>U: "Show the QR image"
```

## Scenario 4: a chat message in My App

The Chat Box opens from a floating button. The message and the conversation history go to the OpenRouter
chat API from the browser, with a bearer key from `REACT_APP_OPENROUTER_API_KEY`. The reply is added to
the chat and to the history.

Source: `my-app/src/components/ChatBox.jsx`.

```mermaid
sequenceDiagram
  participant U as "Learner"
  participant C as "Chat Box"
  participant R as "OpenRouter Chat API"
  U->>C: "Type a message and press Enter or send"
  C->>R: "POST chat completion with bearer key and history"
  R-->>C: "JSON with choices or error"
  C->>C: "Append the reply, or an error text, to messages"
  C-->>U: "Show the reply"
```

Behaviour notes (from the code):

- The model name, `deepseek/deepseek-chat`, is fixed in the code.
- The whole conversation history is sent on each request.
- Errors are shown in the chat as text. The request is not retried.
- The key is read in the browser, so it is part of the page's JavaScript bundle (R-01 in [§11](11-risks-and-technical-debt.md)).

**Evidence:** `Jubayer task/src/App.tsx`, `Jubayer task/src/vite.config.ts`, `Jubayer task/server/src/main.ts`, `Jubayer task/server/src/app.module.ts`, `my-app/src/App.jsx`, `my-app/src/components/QrGenerator.jsx`, `my-app/src/components/ChatBox.jsx`
