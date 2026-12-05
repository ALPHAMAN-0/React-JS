# 10. Quality requirements

## Quality tree

```mermaid
flowchart TD
  q["Quality of the repo"]
  q --> learn["Learnability"]
  q --> run["Runnability"]
  q --> sec["Security baseline"]
  q --> comp["Completeness against the brief"]
  q --> maint["Maintainability"]
  learn --> l1["One topic per folder"]
  run --> r1["Own manifest and lockfile per project"]
  run --> r2["Documented start commands"]
  sec --> s1["Helmet and CORS on the API"]
  sec --> s2["No secret reaches the browser"]
  comp --> c1["Brief features built"]
  maint --> m1["No compiled files mixed with source"]
```

The "No secret reaches the browser" leaf is not met today. See
[§11](11-risks-and-technical-debt.md).

## Quality scenarios

| ID | Quality | Scenario | Status | Evidence |
|----|---------|----------|--------|----------|
| QS-01 | Runnability | A learner runs `npm install` and `npm start` in `my-app`, and the dev server starts on port 3000. | Unverified (not run, static reading only) | [NFR-01](../requirements/traceability-matrix.md) |
| QS-02 | Runnability | With the database container up and the backend in dev mode, the frontend shows the JSON returned by the demo API. | Unverified for runtime. Code path present. | [FR-12](../requirements/traceability-matrix.md) |
| QS-03 | Security | A response from the API carries the headers that helmet sets. | Code present, not run | [NFR-03](../requirements/traceability-matrix.md) |
| QS-04 | Security | The AI API key is never in the browser bundle. | Not met: `my-app` reads it with the `REACT_APP_` prefix | [§11](11-risks-and-technical-debt.md) |
| QS-05 | Learnability | Each practice folder has a README or a start guide. | Partial: CRA READMEs are template text, and some folders have no README | Root README, folder listing |
| QS-06 | Completeness | The murmur timeline in the brief works end to end. | Not met: no murmur features built | [FR-01](../requirements/traceability-matrix.md) to [FR-10](../requirements/traceability-matrix.md) |

## Notes

- QS-01 to QS-03 are written for a developer machine. The repo has no hosting target, so no response time or availability targets exist. None are invented here.
- QS-06 applies only to the full-stack exercise. The brief is the only source for its features.
