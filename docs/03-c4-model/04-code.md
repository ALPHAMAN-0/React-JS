# C4 Level 4: Code, the core domain model

The only entity in the repository is `User`, in the Demo API. No route or service uses it yet.
The diagram shows its fields only, as the entity file defines them.

```mermaid
classDiagram
    class User {
        +number id
        +string name
        +string email
        +boolean isActive
    }
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| User | Entity | TypeORM `@Entity()` | A user row: an auto-generated id, a name, an email and an active flag that defaults to true. |

## Relationships

None. The entity has no relations to other tables.

The MySQL seed file `Jubayer task/db/init_db/test.sql` creates a different table named `test`, not `user`.
The Demo API does not map that table.

**Evidence:** `Jubayer task/server/src/entities/user.entity.ts`, `Jubayer task/server/src/app.module.ts`, `Jubayer task/db/init_db/test.sql`
