# 6. Runtime view

Four scenarios show how the code runs. Each one names the source files it
comes from.

## Scenario 1: the frontend calls the demo API

The full-stack frontend posts to the demo POST route when the page loads. The Vite
dev server forwards the call to the NestJS app. The response is shown as JSON.
Source: `Jubayer task/src/App.tsx`, `Jubayer task/src/vite.config.ts`,
`Jubayer task/server/src/app.controller.ts`.

```mermaid
sequenceDiagram
  participant U as "User browser"
  participant V as "Vite dev server, port 3000"
  participant N as "NestJS API, port 3001"
  U->>V: "POST /api/postTest on page load"
  V->>N: "Proxy the request, changeOrigin set"
  N->>N: "AppController.postTest returns a fixed object"
  N-->>V: "JSON body"
  V-->>U: "JSON body"
  U->>U: "Render JSON inside a pre element"
```

## Scenario 2: the backend starts

`main.ts` creates the Nest app, sets helmet and CORS, and listens on port 3001.
The TypeORM module opens a MySQL connection while the app is built. With
`synchronize` set to true, TypeORM also aligns the schema with the entities
on start. Source: `Jubayer task/server/src/main.ts`,
`Jubayer task/server/src/app.module.ts`.

```mermaid
sequenceDiagram
  participant P as "Node process"
  participant M as "main.ts bootstrap"
  participant T as "TypeORM module"
  participant D as "MySQL on port 3306"
  P->>M: "Run bootstrap"
  M->>T: "Create the Nest application"
  T->>D: "Open connection with the configured credentials"
  T->>D: "Sync schema for the User entity"
  M->>M: "Apply helmet and enable CORS"
  M->>M: "Listen on port 3001"
  M-->>P: "Log a start message"
```

No route queries the database. The connection is opened but the three demo
routes return values in code.

## Scenario 3: the QR code generator

The text typed on the Home page is kept in `App` state. When the user opens
the QR page, the generator creates a data URL from that text and shows it.
Source: `my-app/src/App.js`, `my-app/src/components/Text.js`,
`my-app/src/components/QrGenerator.js`.

```mermaid
sequenceDiagram
  participant U as "User"
  participant A as "App state"
  participant Q as "QrGenerator"
  participant L as "qrcode library"
  U->>A: "Type text on the Home page"
  U->>Q: "Open the QR generator route"
  Q->>L: "toDataURL with the shared text"
  L-->>Q: "Data URL"
  Q-->>U: "Show the QR image"
```

## Scenario 4: a chat message in my-app

The chat box is opened from a floating button. A message is sent to the
OpenRouter chat API from the browser, with a key from an environment variable.
The reply is added to the chat and to the conversation history.
Source: `my-app/src/components/ChatBox.js`.

```mermaid
sequenceDiagram
  participant U as "User"
  participant C as "ChatBox component"
  participant R as "OpenRouter chat API"
  U->>C: "Type a message and press Enter or send"
  C->>R: "POST chat completion with bearer key and history"
  R-->>C: "JSON with choices or error"
  C->>C: "Append reply, or an error text, to messages"
  C-->>U: "Show the reply"
```

Behaviour notes (from the code):

- The model name is fixed in the code.
- The conversation history is sent in full on each request.
- Errors are shown in the chat as text, and the request is not retried.
