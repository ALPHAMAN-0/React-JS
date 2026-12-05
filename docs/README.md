# React-JS docs

This folder documents the React-JS repository. The repo is a collection of
independent practice projects, from static HTML pages to a full-stack
NestJS and React exercise. Start with the architecture overview, then read the
ADRs for the reasons behind the main choices.

Last reviewed: 2026-12-05

## What is in this folder

| Folder | Holds | Start here |
|--------|-------|------------|
| [architecture/](architecture/README.md) | arc42 architecture documentation, 12 sections | [arc42 index](architecture/README.md) |
| [adr/](adr/README.md) | Architecture Decision Records (Nygard format) | [ADR index](adr/README.md) |
| [requirements/](requirements/traceability-matrix.md) | Requirements traceability matrix (RTM) | [traceability matrix](requirements/traceability-matrix.md) |

The repo root also has `ARCHITECTURE.md` and `CLAUDE.md`. They are notes
written before this docs set. They are not part of `docs/`, and this set did
not change them.

## Docs as code

These rules apply to every change in this repo:

1. Docs live in the repo, next to the code they describe.
2. Docs are Markdown. Diagrams are Mermaid, so they render on GitHub.
3. A change to the code and the docs it affects go in the same pull request.
4. A new architectural decision gets a new ADR in [adr/](adr/README.md).
   Never rewrite an accepted ADR. Write a new ADR that supersedes it, and
   change the old status to `superseded by ADR-NNNN`.
5. Every new requirement gets a row in the
   [traceability matrix](requirements/traceability-matrix.md).
6. Every path written in a backticked code span must exist in the repo.
7. Do not put secrets, real credentials or personal data in docs.
   Name environment variables, but never write their values.

## How this set was made

The docs were reconstructed from the code on 2026-12-05. Ask the repo owner
before you trust a statement marked `(inferred)`. Those statements come from
the code and config, not from a written decision.
