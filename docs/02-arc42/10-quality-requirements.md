# 10. Quality requirements

The quality goals are in [§1](01-introduction-and-goals.md). This section turns them into scenarios.
The requirement IDs point to the [traceability matrix](../05-rtm/README.md).

## Quality tree

```mermaid
flowchart LR
  q["Quality of the repository"]
  q --> learn["Learnability"]
  q --> run["Runnability"]
  q --> sec["Security baseline"]
  q --> comp["Completeness against the brief"]
  q --> maint["Maintainability"]
  learn --> l1["QS-05: one topic per folder"]
  run --> r1["QS-01: own manifest per project"]
  run --> r2["QS-02: frontend shows the demo API reply"]
  sec --> s1["QS-03: helmet and CORS on the API"]
  sec --> s2["QS-04: no key reaches the browser"]
  comp --> c1["QS-06: murmur timeline works"]
  maint --> m1["QS-07: no compiled files mixed with source"]
```

The QS-04 leaf is not met today. See [§11](11-risks-and-technical-debt.md), R-01.

## Quality scenarios

| ID | Quality | Scenario | Measure | Related requirement |
|----|---------|----------|---------|---------------------|
| QS-01 | Runnability | A learner runs `npm install` and `npm start` in `my-app`, and the dev server starts on port 3000. | Target not defined. Status: unverified, static reading only. | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-02 | Runnability | With the database container up and the backend in dev mode, the frontend shows the JSON from the demo API. | Target not defined. Status: unverified at run time. The code path is present. | FR-12 ([RTM](../05-rtm/README.md#functional-requirements)) |
| QS-03 | Security | A response from the API carries the headers that helmet sets. | Target not defined. Status: code present, not run. | NFR-03 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-04 | Security | The AI API key is never in the browser bundle. | Target not defined. Status: not met. `my-app` reads it with the `REACT_APP_` prefix. | NFR-07 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-05 | Learnability | Each practice folder has a README or a start guide. | Target not defined. Status: partial. The Create React App READMEs are template text, and some folders have no README. | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-06 | Completeness | The murmur timeline in the brief works end to end. | Target not defined. Status: not met. The murmur features are not built. | FR-01 to FR-10 ([RTM](../05-rtm/README.md#functional-requirements)) |
| QS-07 | Maintainability | The source folders hold no compiled files. | Target not defined. Status: not met. Compiled `.js` files sit beside `.ts` files. | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |

## Notes

- QS-01 to QS-03 are written for a developer machine. The repository has no hosting target, so no response time or availability target exists. None is invented here.
- QS-06 applies only to the full-stack exercise. The brief (`Jubayer task/README.md`) is the only source for its features.

**Evidence:** `my-app/package.json`, `my-app/public/index.html`, `my-app/src/components/ChatBox.js`, `Jubayer task/server/src/main.ts`, `Jubayer task/server/src/main.js`, `todolist/src/App.js`, `portal.aiub/src/App.js`, `Jubayer task/README.md`
