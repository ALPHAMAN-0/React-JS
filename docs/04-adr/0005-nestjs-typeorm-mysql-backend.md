---
status: accepted
date: 2025-12-21
decision-makers: project maintainers
---

# Use NestJS, TypeORM and MySQL for the backend

## Context and Problem Statement

The take-home brief in `Jubayer task/README.md` says the application must use NestJS, React and MySQL. The backend in `Jubayer task/server` needs a framework, an object-relational mapper and a database driver. Which ones should it use?

## Decision Drivers

* The brief requires NestJS, React and MySQL 8.x.
* The backend should have a clear structure of modules, controllers and services.

## Considered Options

* NestJS 10 with TypeORM and the `mysql2` driver on MySQL
* Express with a query builder
* Another database, such as PostgreSQL

## Decision Outcome

Chosen option: "NestJS 10 with TypeORM and the `mysql2` driver on MySQL", because the brief requires NestJS and MySQL, and TypeORM entities describe the tables in code.

### Consequences

* Good, because modules, controllers and services give the backend a clear structure.
* Good, because TypeORM entities describe the tables in code.
* Bad, because `synchronize` is on, so the schema changes on each start (R-03 in [arc42 §11](../02-arc42/11-risks-and-technical-debt.md)).
* Bad, because only one entity exists, and no route uses it. The backend has no real data logic yet.

### Confirmation

`Jubayer task/server/package.json` depends on `@nestjs/core` ^10.4.19, `typeorm` ^0.3.24 and `mysql2`. `Jubayer task/server/src/app.module.ts` configures `type: 'mysql'`. A future change to the schema should use migrations, not `synchronize`, which needs a new ADR.

## Pros and Cons of the Options

### Express with a query builder

* Good, because it is smaller and has fewer concepts.
* Bad, because routes and middleware are wired by hand (inferred).
* Not open: the brief requires NestJS (`Jubayer task/README.md`).

### Another database, such as PostgreSQL

* Good, because it is also widely used with TypeORM (inferred).
* Bad, because the brief names MySQL (`Jubayer task/README.md`).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence: `Jubayer task/server/package.json`, `Jubayer task/server/src/app.module.ts`, `Jubayer task/server/src/entities/user.entity.ts`. The earliest git evidence is the commit that first added `Jubayer task/server/src/app.module.ts` on 2025-12-21. The `class-validator` package is a dependency, but no validation pipe or decorator uses it (see [arc42 §8](../02-arc42/08-crosscutting-concepts.md)). Credentials are in code, not in environment variables (R-02). This is a development setup; see [arc42 §11](../02-arc42/11-risks-and-technical-debt.md).
