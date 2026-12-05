---
status: accepted
date: 2025-12-21
decision-makers: project maintainers
---

# Run MySQL in Docker Compose for local development

## Context and Problem Statement

The full-stack exercise needs MySQL 8.x. A reader must start a database before starting the backend. How should the database be provided so that every machine gets the same version and the same sample data?

## Decision Drivers

* The same database version on every machine.
* One command to start the database.
* Sample data is loaded on first start.

## Considered Options

* MySQL 8.0 in a Docker container, started with Docker Compose
* A MySQL server installed on the host
* A hosted MySQL service

## Decision Outcome

Chosen option: "MySQL 8.0 in a Docker container, started with Docker Compose", because the same version starts with one command and the seed SQL loads on first start.

### Consequences

* Good, because the same database version starts with one command.
* Good, because seed data loads on first start.
* Bad, because Docker must be installed.
* Bad, because the compose file holds development passwords and publishes port 3306 (R-02 and R-05 in [arc42 §11](../02-arc42/11-risks-and-technical-debt.md)).

### Confirmation

`Jubayer task/db/docker-compose.yml` uses the `mysql:8.0` image, mounts `./init_db` to `/docker-entrypoint-initdb.d`, and publishes port 3306. The README in `Jubayer task/README.md` tells the reader to start the database first.

## Pros and Cons of the Options

### A MySQL server installed on the host

* Good, because Docker is not needed.
* Bad, because the setup differs by machine, and the reader must create users and databases by hand (inferred).

### A hosted MySQL service

* Good, because there is no local setup.
* Bad, because it needs an account, costs and network access (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence: `Jubayer task/db/docker-compose.yml`, `Jubayer task/db/docker/Dockerfile`, `Jubayer task/db/init_db/test.sql`, `Jubayer task/db/.gitignore`. The earliest git evidence is the commit that first added the compose file on 2025-12-21. The seed script runs only when the data folder is empty. The data folder is git-ignored, so a reset needs a manual step (inferred from the mounted volume).
