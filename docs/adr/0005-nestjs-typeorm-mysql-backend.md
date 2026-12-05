# ADR-0005: Use NestJS, TypeORM and MySQL for the backend

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown.

## Context
The brief in `Jubayer task/README.md` says the application must use NestJS, React and MySQL. The backend in `Jubayer task/server` is NestJS 10 with the NestJS CLI layout. It uses TypeORM with the `mysql2` driver. Its `app.module.ts` sets the MySQL connection, and `user.entity.ts` defines an entity.

## Decision
We build the backend with NestJS 10, and we use TypeORM on MySQL for persistence.

## Alternatives Considered
### Alternative 1: Express with a query builder
- **Pros**: Smaller, fewer concepts.
- **Cons**: More manual wiring of routes and middleware.
- **Why not**: The brief requires NestJS, so this option was not open to the author (stated in `Jubayer task/README.md`).

### Alternative 2: Another database such as PostgreSQL
- **Pros**: Also widely used with TypeORM.
- **Cons**: The brief requires MySQL 8.x.
- **Why not**: The brief names MySQL (`Jubayer task/README.md`).

## Consequences
### Positive
- Modules, controllers and services give the backend a clear structure.
- TypeORM entities describe the tables in code.

### Negative
- `synchronize` is on, so the schema changes on each start (R-03).
- Only one entity exists, and no route uses it. The backend has no real data logic yet.

### Risks
- Credentials are in code, not in environment variables (R-02).
- The unused `class-validator` dependency suggests validation was planned, but it is not used (R-04).
