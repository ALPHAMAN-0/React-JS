# ADR-0006: Run MySQL in Docker Compose for local development

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown.

## Context
The full-stack exercise needs MySQL 8.x. The root README and `Jubayer task/README.md` tell the reader to start the database with Docker Compose before the backend. The compose file in `Jubayer task/db` uses the `mysql:8.0` image, mounts an init folder with SQL, and mounts a config file for the character set.

## Decision
We run MySQL 8.0 in a Docker container, started with `docker-compose up -d` from `Jubayer task/db`. The database is seeded by the SQL in `Jubayer task/db/init_db`.

## Alternatives Considered
### Alternative 1: A MySQL server installed on the host
- **Pros**: No Docker needed.
- **Cons**: Setup differs by machine. The reader must create users and databases by hand.
- **Why not**: Not stated in the repo (inferred).

### Alternative 2: A hosted MySQL service
- **Pros**: No local setup.
- **Cons**: Costs, accounts and network access are needed.
- **Why not**: Not stated in the repo (inferred).

## Consequences
### Positive
- The same database version starts with one command.
- Seed data loads on first start.

### Negative
- Docker must be installed.
- The compose file holds development passwords and publishes port 3306 (R-02, R-05).

### Risks
- The seed script runs only when the data folder is empty. The data folder is git-ignored, so a reset needs a manual step (inferred from the mounted volume).
