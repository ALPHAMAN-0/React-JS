# C4 Level 1: System context, React-JS Practice Collection

This diagram shows the repository as one box. It is a set of practice projects, not one
application. The Learner runs the projects. The Reviewer checks the full-stack exercise. The
only external systems are the OpenRouter Chat API, used by My App, and the Public CDNs, used by
My App's page shell.

```mermaid
flowchart TB
    learner(["<b>Learner</b><br/>[Person]<br/>Runs the practice projects to learn React"])
    reviewer(["<b>Reviewer</b><br/>[Person]<br/>Runs the full-stack exercise and checks the brief"])
    collection["<b>React-JS Practice Collection</b><br/>[Software System]<br/>Small React and full-stack practice projects"]
    openrouter["<b>OpenRouter Chat API</b><br/>[External System]<br/>Returns AI chat replies"]
    cdns["<b>Public CDNs</b><br/>[External System]<br/>Serve Bootstrap, Font Awesome and a QR script"]

    learner -->|"Opens and runs the projects using<br/>[Browser, npm, Docker]"| collection
    reviewer -->|"Runs the exercise and checks its features using<br/>[Browser, npm, Docker]"| collection
    collection -->|"Sends chat messages and history using<br/>[HTTPS/JSON]"| openrouter
    collection -->|"Loads CSS and JavaScript using<br/>[HTTPS]"| cdns

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class learner,reviewer c4person
    class collection c4system
    class openrouter,cdns c4external
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Learner | Person | Not applicable | Repo owner and learner. Runs each project to study one topic. |
| Reviewer | Person | Not applicable | Evaluator of the full-stack exercise. Checks the features in the brief. |
| React-JS Practice Collection | Software system | Mixed: HTML, React, NestJS, MySQL | The repository. Holds the practice projects. |
| OpenRouter Chat API | External system | HTTPS JSON API | Returns the reply to a chat message in My App. |
| Public CDNs | External system | jsDelivr and cdnjs | Serve the Bootstrap, Font Awesome and QR script files that My App's page loads. |

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Learner | React-JS Practice Collection | Opens the static pages and runs the React apps | Browser, npm, Docker |
| Reviewer | React-JS Practice Collection | Runs the full-stack exercise | Browser, npm, Docker |
| React-JS Practice Collection | OpenRouter Chat API | Sends chat messages and the conversation history | HTTPS, JSON, bearer key from `REACT_APP_OPENROUTER_API_KEY` |
| React-JS Practice Collection | Public CDNs | Loads CSS and JavaScript files | HTTPS |

Note: the chat call is made from the browser, not from a server. See [ADR-0007](../04-adr/0007-call-the-ai-chat-api-from-the-browser.md).

**Evidence:** `README.md`, `my-app/src/components/ChatBox.js`, `my-app/public/index.html`, `Jubayer task/README.md`
