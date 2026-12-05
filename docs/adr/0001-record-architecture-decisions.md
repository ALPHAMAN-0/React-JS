# ADR-0001: Record architecture decisions

**Date**: 2026-12-05
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The Date above is the day this record was made. No earlier file in the repo shows when this choice was made.

## Context
The repo holds several practice projects and one full-stack exercise. The
choices behind them, such as the framework per folder and the backend stack,
are visible only in manifests and config. The root ARCHITECTURE.md is a short
note on layout, with no record of why. Later changes need a place to explain
their reasons.

## Decision
We record architecture decisions as ADRs in `docs/adr/`, in the Nygard format, with one file per decision and numbers that only go up.

## Alternatives Considered
### Alternative 1: Keep decisions in the root ARCHITECTURE.md
- **Pros**: One file, already present.
- **Cons**: One file grows without limit, and past choices are overwritten rather than kept.
- **Why not**: The file is a layout note, not a decision log (inferred).

### Alternative 2: Put decisions in commit messages only
- **Pros**: No extra files.
- **Cons**: Hard to find and to link. Not visible in the docs.
- **Why not**: The repo has no record of commit-based decisions to read from (inferred).

## Consequences
### Positive
- Each decision has a number, a status and a reason.
- Other docs can link to a decision.

### Negative
- Each new decision needs a file and an index row.

### Risks
- Records can drift from the code if nobody updates them. The rules in [docs/README.md](../README.md) ask for an ADR in the same pull request as the change.
