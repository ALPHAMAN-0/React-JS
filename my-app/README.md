# my-app

A small React app with a text tool, a QR code generator, a dark and light theme, and an AI chat box. It is built with [React](https://react.dev/) and [Vite](https://vite.dev/).

## Commands

Run `npm install` once, then:

| Command | What it does |
|---------|--------------|
| `npm start` | Starts the app at [http://localhost:3000](http://localhost:3000) and reloads when you save a file |
| `npm test` | Runs the tests with [Vitest](https://vitest.dev/) |
| `npm run lint` | Checks the code for common mistakes |
| `npm run build` | Builds the app for production into the `build` folder |
| `npm run preview` | Shows the production build on your machine |

You need the latest Node.js v22 or v24.

## AI chat box

The chat box needs an [OpenRouter](https://openrouter.ai/) key. Put it in a file named `.env` in this folder:

```
REACT_APP_OPENROUTER_API_KEY=your-key-here
```

Git ignores `.env`. The key is built into the page, so anyone who opens a published copy can read it. Use it only on your own machine.
