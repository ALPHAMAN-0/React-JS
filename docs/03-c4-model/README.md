# C4 model

The C4 model shows a software architecture as maps at different zoom levels, like map tiles:
a context view, then containers, then components, then code. These pages are the only diagrams
for this repository. The [arc42 pages](../02-arc42/README.md) link here instead of copying them.

| Level | Page | Shows | Audience |
|-------|------|-------|----------|
| 1 | [System context](01-system-context.md) | The repository as one box, its users and the external systems it uses | Everyone |
| 2 | [Container](02-container.md) | The runnable parts (apps, API, database) and how they talk | Technical readers |
| 3 | [Component](03-component.md) | The main parts inside the My App and Demo API containers | Developers |
| 4 | [Code](04-code.md) | The one domain entity in the code | Developers |
| + | [Deployment](05-deployment.md) | Where the containers run during development | Developers |

Names are the same on every page and in arc42 and the RTM: Learner, Reviewer, React-JS Practice
Collection, Static Pages, My App, Starter Apps, Full-stack Frontend, Demo API, MySQL Database,
OpenRouter Chat API and Public CDNs.

## Legend

```mermaid
flowchart LR
    p(["<b>Person</b><br/>[Person]"])
    s["<b>Software system</b><br/>[Software System]"]
    c["<b>Container</b><br/>[Container: technology]"]
    k["<b>Component</b><br/>[Component: technology]"]
    x["<b>External system</b><br/>[External System]"]
    d[("<b>Data store</b><br/>[Container: MySQL]")]

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class p c4person
    class s c4system
    class c,d c4container
    class k c4component
    class x c4external
```

Notation: every box has a name, a type in brackets and, for containers and components, a
technology. Every arrow has a verb label and the protocol or technology in brackets.

**Evidence:** `README.md`, `ARCHITECTURE.md`, `my-app/package.json`, `Jubayer task/src/package.json`, `Jubayer task/server/package.json`
