---
status: accepted
date: 2025-12-23
decision-makers: project maintainers
---

# Call the AI chat API directly from the browser

## Context and Problem Statement

The `my-app` chat box answers user questions with an external AI model through the OpenRouter chat completions API. The app has no server of its own. Where should the API call and its key live?

## Decision Drivers

* The app should run as a static React page with no server.
* The API key must not be exposed to the people who use the app.
* The chat should be simple to read for a learner.

## Considered Options

* Call the OpenRouter API from the browser, with the key read from a `REACT_APP_` environment variable
* Call the OpenRouter API through a server route that holds the key
* Remove the chat box

## Decision Outcome

Chosen option: "Call the OpenRouter API from the browser, with the key read from a `REACT_APP_` environment variable", because it needs no server and keeps the chat code in one component. The cost is that Create React App puts the key into the browser bundle, which is a known security weakness of this choice (see the consequences).

### Consequences

* Good, because `my-app` runs with no server.
* Good, because the chat logic is in one component, `my-app/src/components/ChatBox.js`.
* Bad, because the key read from `REACT_APP_OPENROUTER_API_KEY` is built into the public JavaScript bundle. Anyone who loads the page can read it (R-01 in [arc42 §11](../02-arc42/11-risks-and-technical-debt.md)).
* Bad, because the model name is fixed in the code, and the full conversation is sent on each request.

### Confirmation

`my-app/src/components/ChatBox.js` reads `process.env.REACT_APP_OPENROUTER_API_KEY` and calls `https://openrouter.ai/api/v1/chat/completions` with a bearer header. The security quality goal "The AI API key is never in the browser bundle" is not met (QS-04 in [arc42 §10](../02-arc42/10-quality-requirements.md)). A future change should move the call to a server route, which needs a new ADR that supersedes this one.

## Pros and Cons of the Options

### Call the OpenRouter API from the browser

* Good, because there is no server to deploy or run.
* Bad, because the key is exposed in the bundle.

### Call the OpenRouter API through a server route

* Good, because the key stays on the server (inferred).
* Bad, because a server must be built and run, which this repository does not have (inferred).

### Remove the chat box

* Good, because there is no key and no external call.
* Bad, because the requirement for the chat box (FR-16 in the [RTM](../05-rtm/README.md)) is lost (inferred).

## More Information

Written on 2026-12-06 from the code, as a new record for a decision that the code shows and no earlier record covers. Evidence: `my-app/src/components/ChatBox.js` (first added 2025-12-23), `my-app/public/index.html`. The original reasoning was not recorded; points marked (inferred) are reconstructed. The earliest git evidence is the commit that added `ChatBox.js` on 2025-12-23. Related: [ADR-0001](0001-use-markdown-architectural-decision-records.md).
