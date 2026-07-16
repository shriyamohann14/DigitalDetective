# Digital Detective

# Database Design

**Version:** 1.0.0

**Document ID:** DD-DB-001

**Project Type:** Browser-Based Media Literacy Investigation Platform

**Prepared By:** Digital Detective Development Team

**Status:** Final

**Last Updated:** July 2026

---

# Revision History

| Version | Date | Author | Description |
|----------|------|--------|-------------|
| 1.0.0 | July 2026 | Digital Detective Team | Initial Release |

---

# Table of Contents

1. Database Overview
2. Design Goals
3. Why PostgreSQL
4. Why Prisma ORM
5. Database Architecture
6. Database Design Principles
7. Entity Relationship Overview
8. Core Entities

---

# 1. Database Overview

Digital Detective uses a relational database to provide secure, consistent, and structured storage for application data.

The database stores all persistent information required by the platform, including user accounts, authentication sessions, investigation cases, missions, evidence, player progress, investigation reports, and leaderboard data.

The database is designed to support deterministic investigation evaluation while maintaining data integrity, security, and scalability.

PostgreSQL is selected as the primary database management system and Prisma ORM is used as the data access layer.

---

# 2. Design Goals

The database has been designed with the following objectives.

## Data Integrity

The database must maintain accurate and consistent information by enforcing relationships, constraints, and validation rules.

---

## Security

Sensitive information such as passwords and authentication data must be securely stored.

The database must never expose confidential information directly to clients.

---

## Maintainability

The schema should remain easy to understand and modify as the project evolves.

Each table has a clearly defined responsibility.

---

## Scalability

The design should support future expansion without requiring major structural changes.

Examples include:

- New investigation cases
- Additional missions
- New rule sets
- Achievement systems
- Analytics
- Administrative tools

---

## Performance

The schema should support efficient querying through:

- Proper normalization
- Indexing
- Optimized relationships
- Transaction management

---

# 3. Why PostgreSQL

PostgreSQL was selected because it is a mature, open-source relational database management system with strong support for transactional applications.

## Advantages

### Relational Data Model

Digital Detective contains highly related entities such as:

- Users
- Cases
- Missions
- Evidence
- Progress
- Reports

A relational database naturally models these relationships.

---

### ACID Compliance

PostgreSQL guarantees:

- Atomicity
- Consistency
- Isolation
- Durability

These guarantees ensure that important operations such as investigation submission and report generation remain reliable.

---

### Strong Constraints

PostgreSQL supports:

- Primary Keys
- Foreign Keys
- Unique Constraints
- Check Constraints
- Transactions

These features reduce application-level errors and preserve data integrity.

---

### Performance

PostgreSQL provides efficient indexing, query optimization, and transaction handling suitable for medium-scale applications.

---

### Community Support

PostgreSQL has extensive documentation, long-term stability, and widespread industry adoption.

---

# 4. Why Prisma ORM

Prisma serves as the database abstraction layer between the application and PostgreSQL.

Rather than writing raw SQL throughout the codebase, the application interacts with the database using Prisma Client.

---

## Benefits

### Type Safety

Prisma automatically generates TypeScript types from the database schema.

This reduces runtime errors and improves developer productivity.

---

### Simplified Queries

Prisma provides a clean and expressive API for common database operations.

Examples include:

- Create
- Read
- Update
- Delete
- Transactions
- Relations

---

### Migration Management

Prisma maintains version-controlled database migrations.

Every schema modification is tracked and can be reproduced across development environments.

---

### Improved Maintainability

Database logic remains centralized and consistent across the application.

Repositories interact with Prisma instead of embedding SQL statements throughout the codebase.

---

# 5. Database Architecture

The backend communicates with PostgreSQL through Prisma.

No application layer communicates directly with the database.

```text
Application

↓

Service

↓

Repository

↓

Prisma Client

↓

PostgreSQL
```

This layered approach separates business logic from persistence logic.

---

# 6. Database Design Principles

The following principles govern the database design.

---

## Normalization

The schema follows relational normalization principles to minimize data duplication and maintain consistency.

Shared information is stored once and referenced using foreign keys.

---

## Single Responsibility

Each table represents one business concept.

Examples:

- Users store account information.
- Cases store investigation collections.
- Missions store investigation tasks.
- Evidence stores investigation material.

No table performs multiple unrelated responsibilities.

---

## Referential Integrity

Relationships between tables are enforced using foreign key constraints.

The database prevents orphaned records and invalid references.

---

## Server Authority

The database stores only backend-generated investigation scores.

Client applications never write official scores directly.

---

## Auditability

Investigation actions and generated reports are permanently stored to support reproducibility and future review.

---

## Extensibility

Future features should be added by introducing new tables rather than modifying existing structures whenever possible.

---

# 7. Entity Relationship Overview

The following logical relationships exist within the database.

```text
User

│

├── Sessions

├── Progress

├── MissionAttempts

│        │

│        ├── ActionLogs

│        └── InvestigationReports

│

Leaderboard

Case

│

└── Missions

      │

      ├── Evidence

      ├── Dialogue

      ├── Timeline

      └── Objectives
```

This hierarchy separates educational content from player-generated data.

---

# 8. Core Entities

The following entities form the foundation of the database.

| Entity | Purpose |
|---------|---------|
| User | Stores player accounts |
| Session | Stores authentication sessions |
| Case | Investigation collections |
| Mission | Individual investigation tasks |
| Evidence | Investigation evidence |
| Dialogue | Character conversations |
| Timeline | Chronological investigation events |
| MissionAttempt | Active investigation instance |
| ActionLog | Recorded player actions |
| InvestigationReport | Generated investigation report |
| Progress | Player progression |
| Leaderboard | Ranking information |

Each entity has a single responsibility and participates in well-defined relationships with other entities.

The complete schema, relationships, and constraints are described in the following sections of this document.

---

# 9. Database Tables

The database is organized into logical domains. Each table has a single responsibility and is connected to related entities through foreign key relationships.

---

## 9.1 User

### Purpose

Stores registered player accounts.

### Responsibilities

- Account identity
- Authentication information
- User profile
- Account status

### Main Attributes

- User ID
- Full Name
- Email Address
- Password Hash
- Role
- Account Status
- Created Date
- Updated Date

### Relationships

- One User → Many Sessions
- One User → Many Mission Attempts
- One User → One Progress Record
- One User → Many Investigation Reports

---

## 9.2 Session

### Purpose

Stores authenticated user sessions.

### Responsibilities

- Refresh token tracking
- Session expiration
- Device tracking
- Logout management

### Main Attributes

- Session ID
- User ID
- Refresh Token Hash
- Device Information
- IP Address
- Expiration Time

### Relationships

- Many Sessions → One User

---

## 9.3 Case

### Purpose

Represents an investigation case.

A case groups together multiple investigation missions under a common storyline.

### Responsibilities

- Case information
- Educational objective
- Publication status

### Main Attributes

- Case ID
- Title
- Description
- Difficulty
- Status
- Created Date

### Relationships

- One Case → Many Missions

---

## 9.4 Mission

### Purpose

Represents an individual investigation.

Every mission belongs to exactly one case.

### Responsibilities

- Investigation objective
- Mission metadata
- Investigation configuration

### Main Attributes

- Mission ID
- Case ID
- Title
- Objective
- Difficulty
- Estimated Duration

### Relationships

- Many Missions → One Case
- One Mission → Many Evidence
- One Mission → Many Dialogue
- One Mission → Many Timeline Events
- One Mission → Many Mission Attempts

---

## 9.5 Evidence

### Purpose

Stores investigation evidence.

Evidence represents the information players inspect during an investigation.

### Responsibilities

- Evidence metadata
- Content reference
- Investigation value

### Main Attributes

- Evidence ID
- Mission ID
- Evidence Type
- Title
- Description
- Source
- Metadata

### Relationships

- Many Evidence → One Mission

---

## 9.6 Dialogue

### Purpose

Stores conversations used during investigations.

### Responsibilities

- Character interactions
- Investigation conversations
- Narrative progression

### Relationships

- Many Dialogue Records → One Mission

---

## 9.7 Timeline

### Purpose

Stores chronological events for investigations.

### Responsibilities

- Event ordering
- Time references
- Investigation context

### Relationships

- Many Timeline Events → One Mission

---

## 9.8 MissionAttempt

### Purpose

Represents one investigation attempt made by a player.

Every investigation creates exactly one Mission Attempt.

### Responsibilities

- Investigation state
- Start time
- Submission time
- Current progress

### Main Attributes

- Attempt ID
- User ID
- Mission ID
- Status
- Started At
- Submitted At

### Relationships

- Many Attempts → One User
- Many Attempts → One Mission
- One Attempt → Many Action Logs
- One Attempt → One Investigation Report

---

## 9.9 ActionLog

### Purpose

Stores every investigation action.

The Action Log is the primary input for the Rule Engine.

### Responsibilities

- Investigation history
- Rule Engine input
- Audit trail

### Main Attributes

- Action ID
- Attempt ID
- Action Type
- Target Object
- Timestamp
- Metadata

### Relationships

- Many Action Logs → One Mission Attempt

---

## 9.10 InvestigationReport

### Purpose

Stores the generated investigation report.

The report is created only after investigation submission.

### Responsibilities

- Final investigation score
- Category scores
- Educational feedback
- Investigation summary

### Relationships

- One Report → One Mission Attempt
- Many Reports → One User

---

## 9.11 Progress

### Purpose

Stores player progression.

### Responsibilities

- Completed missions
- Completed cases
- Experience
- Overall statistics

### Relationships

- One Progress Record → One User

---

## 9.12 Leaderboard

### Purpose

Stores ranking information.

### Responsibilities

- Player ranking
- Total score
- Ranking statistics

### Relationships

- One Leaderboard Entry → One User

---

# 10. Database Relationships

The database follows a normalized relational model.

## Relationship Summary

```text
User
 ├── Session
 ├── Progress
 ├── MissionAttempt
 │      ├── ActionLog
 │      └── InvestigationReport
 │
 └── Leaderboard

Case
 └── Mission
        ├── Evidence
        ├── Dialogue
        └── Timeline
```

---

## Cardinality

| Parent | Child | Relationship |
|---------|-------|--------------|
| User | Session | One-to-Many |
| User | MissionAttempt | One-to-Many |
| User | Progress | One-to-One |
| User | InvestigationReport | One-to-Many |
| User | Leaderboard | One-to-One |
| Case | Mission | One-to-Many |
| Mission | Evidence | One-to-Many |
| Mission | Dialogue | One-to-Many |
| Mission | Timeline | One-to-Many |
| Mission | MissionAttempt | One-to-Many |
| MissionAttempt | ActionLog | One-to-Many |
| MissionAttempt | InvestigationReport | One-to-One |

---

# 11. Constraints

To preserve data integrity, the following constraints are enforced.

## Primary Keys

Every table contains a unique primary key.

---

## Foreign Keys

Every relationship is enforced through foreign key constraints.

No orphaned records are permitted.

---

## Unique Constraints

Examples include:

- User Email
- Refresh Token Identifier
- Leaderboard User Entry

---

## Required Fields

Critical fields such as identifiers, foreign keys, timestamps, and authentication data cannot be null.

---

## Validation Constraints

The database enforces appropriate limits where applicable, including:

- Valid role values
- Valid status values
- Positive numeric values
- Required timestamps

Application-level validation complements these constraints using Zod.

---

# 12. Indexing Strategy

Indexes improve query performance for frequently accessed data.

Indexes should be created for:

- Email
- User ID
- Case ID
- Mission ID
- Attempt ID
- Created Date
- Updated Date
- Leaderboard Score
- Report Date

Composite indexes should be used where queries commonly filter on multiple columns, such as:

- User ID + Mission ID
- User ID + Created Date
- Mission ID + Status

---

# 13. Cascade Rules

Relationships use controlled cascade behavior.

| Operation | Strategy |
|-----------|----------|
| Delete User | Restrict or Soft Delete |
| Delete Case | Restrict |
| Delete Mission | Cascade to educational content only |
| Delete Mission Attempt | Restrict |
| Delete Investigation Report | Restrict |
| Delete Action Log | Cascade with Mission Attempt if appropriate |

Investigation history should not be removed unintentionally.

---

# 14. Transactions

Database transactions are required for operations involving multiple related updates.

Examples include:

- User registration
- Investigation submission
- Report generation
- Progress update
- Leaderboard update

A transaction ensures that either all related operations succeed together or all changes are rolled back.

---

# 15. Prisma Design Principles

Prisma is used as the only interface between the backend and PostgreSQL.

The following principles apply:

- All database access goes through repositories.
- Raw SQL should be avoided unless necessary for performance.
- Use Prisma relations instead of manual joins where appropriate.
- Keep schema and migrations under version control.
- Generate the Prisma Client after every schema change.
- Never access Prisma directly from controllers or middleware.

---

# 16. Migration Strategy

Database schema changes are managed using Prisma Migrations.

Every structural modification to the database must be version-controlled and reproducible across all development environments.

The migration process ensures that developers, testing environments, and production databases remain synchronized.

## Migration Principles

- Every schema modification creates a new migration.
- Existing migrations must never be modified after being committed.
- Migrations are committed to version control.
- Database changes are reviewed before deployment.
- Production databases use migration deployment rather than development migration commands.

---

## Development Workflow

Whenever the schema changes:

```bash
npx prisma migrate dev --name <migration_name>
```

After a successful migration:

```bash
npx prisma generate
```

---

## Production Workflow

Production databases should only apply previously generated migrations.

```bash
npx prisma migrate deploy
```

---

## Migration Naming Convention

Migration names should describe the structural change.

Examples:

```text
init

add_user_sessions

add_investigation_reports

add_progress_tracking

update_leaderboard_indexes
```

---

# 17. Database Seeding Strategy

Seed data provides a predictable starting point for development and testing.

The seed process populates the database with essential application data.

Examples include:

- Administrator account
- Sample investigation cases
- Missions
- Evidence
- Dialogue
- Timeline events
- Leaderboard test data

The seed process should never overwrite production data.

---

## Development Seed

```bash
npm run prisma:seed
```

---

## Seed Principles

- Seed data should be deterministic.
- Seed data should be idempotent whenever possible.
- Sensitive production information must never appear in seed files.
- Development accounts should use secure password hashes.

---

# 18. Query Optimization Strategy

Efficient database access improves application performance and reduces server load.

The following principles should be followed.

---

## Select Only Required Fields

Retrieve only the columns required for a specific operation.

Avoid loading unnecessary data.

---

## Avoid N+1 Queries

Use Prisma relations efficiently.

Prefer eager loading when multiple related records are always required.

---

## Pagination

Large datasets should always be paginated.

Examples include:

- Leaderboards
- Investigation history
- User lists
- Case listings

---

## Filtering

Filtering should occur in the database rather than in application memory.

---

## Sorting

Sorting should be delegated to PostgreSQL whenever possible.

---

## Aggregation

Database aggregation should be preferred over manual aggregation inside the backend.

Examples:

- Total investigations
- Average score
- Leaderboard ranking
- Mission completion statistics

---

# 19. Performance Considerations

The database should remain responsive under increasing data volume.

Key performance strategies include:

- Proper indexing.
- Efficient query design.
- Normalized schema.
- Controlled transactions.
- Connection pooling.
- Optimized relation loading.
- Avoiding duplicate data.

The backend should continuously monitor slow queries and optimize them when necessary.

---

# 20. Backup and Recovery Strategy

Persistent user data must be protected against accidental loss.

## Backup Objectives

- Preserve user accounts.
- Preserve investigation history.
- Preserve reports.
- Preserve progress.
- Preserve leaderboard data.

---

## Recovery Objectives

Recovery procedures should restore the database to a consistent state with minimal data loss.

Recovery testing should be performed periodically during long-term maintenance.

For managed PostgreSQL providers such as Neon, backup and restore capabilities should follow the provider's recommended practices.

---

# 21. Database Security

Database security is implemented at multiple layers.

## Authentication

Only backend services communicate directly with PostgreSQL.

Database credentials are never exposed to clients.

---

## Authorization

Application authorization is enforced before database operations are executed.

Unauthorized users cannot access protected records.

---

## Encrypted Communication

Database connections use encrypted communication in production.

---

## SQL Injection Protection

Database access is performed exclusively through Prisma.

Parameterized queries eliminate the need for manually constructing SQL statements.

---

## Sensitive Data

Sensitive information stored in the database includes:

- Password hashes
- Refresh token hashes
- Session information

Sensitive data is never stored in plain text.

---

## Principle of Least Privilege

Database credentials should provide only the permissions required by the application.

Administrative database access should remain separate from application access.

---

# 22. Database Naming Standards

Consistent naming improves readability and maintainability.

## Tables

- Singular nouns.
- PascalCase in Prisma models.
- Clear and descriptive names.

Examples:

```text
User

Session

Mission

Evidence

ActionLog

InvestigationReport
```

---

## Columns

Use descriptive camelCase names.

Examples:

```text
createdAt

updatedAt

passwordHash

missionId

userId

startedAt
```

---

## Foreign Keys

Foreign keys follow the pattern:

```text
parentEntityId
```

Examples:

```text
userId

caseId

missionId

attemptId
```

---

## Indexes

Index names should clearly describe their purpose.

Examples:

```text
user_email_idx

mission_case_idx

leaderboard_score_idx
```

---

# 23. Future Scalability

The database has been designed to support future expansion without major structural redesign.

Potential future additions include:

- Achievement system
- Badges
- Analytics
- Investigation categories
- Multiplayer support
- Administrative dashboard
- Audit history
- Notification system
- Additional educational content

These features can be introduced by adding new tables and relationships while preserving the existing schema.

---

# 24. Database Design Summary

The Digital Detective database is designed around the principles of consistency, maintainability, security, and scalability.

PostgreSQL provides reliable relational data storage, while Prisma offers a type-safe and maintainable interface between the backend and the database.

The schema emphasizes:

- Strong relational integrity.
- Deterministic investigation storage.
- Secure authentication data.
- Efficient querying.
- Modular expansion.
- Long-term maintainability.

By separating educational content from player-generated data and enforcing clear relationships between entities, the database provides a stable foundation for the entire backend architecture.

---

# Related Documents

- 01 – Executive Summary
- 02 – Software Requirements Specification
- 03 – Backend Architecture
- 05 – API & Authentication
- 06 – Security & Deployment
- 07 – Development Guide

---

**End of Document**

**Document ID:** DD-DB-001

**Version:** 1.0.0

**Status:** Final