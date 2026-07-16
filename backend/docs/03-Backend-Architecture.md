# Digital Detective

# Backend Architecture

**Version:** 1.0.0

**Document ID:** DD-BA-001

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

1. Architecture Overview
2. Design Principles
3. Technology Stack
4. High-Level Architecture
5. Request Lifecycle
6. Layered Architecture
7. Project Structure
8. Dependency Rules

---

# 1. Architecture Overview

Digital Detective follows a modular, layered backend architecture built around the principle of separation of concerns.

Every layer has a single responsibility and communicates only with adjacent layers. Business logic remains independent from presentation logic, persistence logic, and infrastructure components.

The backend serves as the authoritative source for authentication, investigation evaluation, data persistence, and security enforcement.

All investigation scoring is performed exclusively on the backend to guarantee deterministic and reproducible results.

---

# 2. Architecture Goals

The backend architecture is designed to achieve the following objectives.

## Security

- Secure authentication.
- Secure authorization.
- Input validation.
- Backend-authoritative scoring.
- Secure database access.
- Protection against common web vulnerabilities.

---

## Maintainability

- Modular project structure.
- Feature-based organization.
- Clear dependency direction.
- Minimal coupling.
- High cohesion.

---

## Scalability

The architecture supports future expansion through:

- Additional investigation cases.
- New rule sets.
- Additional API modules.
- Future administrative tools.
- New report types.

---

## Testability

Business logic is isolated from infrastructure.

This allows:

- Unit testing.
- Integration testing.
- Rule Engine testing.
- API testing.

---

# 3. Design Principles

The backend follows the following software engineering principles.

## Single Responsibility Principle

Each module performs exactly one responsibility.

Examples:

- Authentication manages authentication.
- Repository manages persistence.
- Service manages business logic.
- Controller manages HTTP communication.

---

## Separation of Concerns

Business logic is never mixed with:

- Database logic.
- HTTP logic.
- Validation.
- Logging.
- Configuration.

Each concern exists independently.

---

## Dependency Direction

Dependencies always point inward.

Presentation Layer

↓

Business Layer

↓

Data Layer

Never the opposite.

---

## Backend Authority

The backend is always responsible for:

- Authentication.
- Authorization.
- Investigation evaluation.
- Report generation.
- Database persistence.

The frontend never performs official business decisions.

---

## Deterministic Processing

The same Action Log always produces:

- Same category scores.
- Same Investigation Score.
- Same Investigation Report.

No randomness is permitted.

---

# 4. Technology Stack

## Runtime

Node.js

---

## Language

TypeScript

---

## Framework

Express.js

---

## Database

PostgreSQL

Hosted on Neon.

---

## ORM

Prisma

Responsible for:

- Queries
- Migrations
- Relations
- Transactions

---

## Authentication

JWT

Refresh Tokens

bcrypt

---

## Validation

Zod

Every request entering the backend is validated before business logic executes.

---

## Logging

Pino

Used for:

- Request logs
- Error logs
- Security logs
- Investigation logs

---

## Security

Helmet

CORS

Rate Limiting

HTTPS

Environment Variables

---

# 5. High-Level Architecture

```text
                     Browser

                        │

                        ▼

               React Frontend (Vite)

                        │

                 HTTPS REST API

                        │

                        ▼

               Express Application

                        │

        ┌───────────────┼────────────────┐
        │               │                │
        ▼               ▼                ▼

 Authentication   Investigation      Database
  & Security       Rule Engine        Services

        │               │                │

        └───────────────┴────────────────┘

                        │

                        ▼

              PostgreSQL (Neon)
```

Every request enters through Express.

The request passes through middleware.

Validated requests enter the appropriate feature.

Business logic executes.

Database operations occur through Prisma.

The response is returned as JSON.

---

# 6. Request Lifecycle

Every request follows the same lifecycle.

```text
Client Request

↓

Express

↓

Security Middleware

↓

Rate Limiter

↓

Authentication

↓

Authorization

↓

Validation

↓

Route

↓

Controller

↓

Service

↓

Repository

↓

Prisma

↓

PostgreSQL

↓

Repository

↓

Service

↓

Controller

↓

HTTP Response
```

Each stage performs one responsibility.

This makes debugging significantly easier.

---

# 7. Layered Architecture

The backend consists of five logical layers.

---

## Layer 1

Presentation Layer

Responsible for:

- HTTP Requests
- HTTP Responses
- Routing

Folders

```text
routes/

controllers/
```

---

## Layer 2

Business Layer

Responsible for:

- Business Rules
- Investigation Logic
- Authentication Logic

Folders

```text
services/

engine/
```

---

## Layer 3

Persistence Layer

Responsible for:

- Database Access

Folder

```text
repositories/
```

---

## Layer 4

Infrastructure Layer

Responsible for:

- Database
- Logger
- Configuration
- Security
- Middleware

Folders

```text
config/

database/

middleware/

logger/

security/
```

---

## Layer 5

Shared Layer

Responsible for reusable code.

Folders

```text
shared/
```

Contains

- Types
- Enums
- Constants
- Errors
- Utilities
- Interfaces
- DTOs
- Validators

---

# 8. Project Structure

```text
backend/

src/

config/
database/
engine/
features/
logger/
middleware/
routes/
security/
shared/

prisma/

tests/

docs/
```

---

## Features

Each feature is independent.

Example

```text
features/

auth/

cases/

missions/

progress/

leaderboard/

users/

investigation/
```

Every feature follows the same internal architecture.

```text
feature/

controller

service

repository

routes

dto

validator

types
```

This consistency reduces onboarding time and improves maintainability.

---

# 9. Dependency Rules

The following dependency rules are mandatory.

Controllers may depend on:

- Services

Only.

---

Services may depend on:

- Repositories
- Engine
- Shared
- Logger

---

Repositories may depend on:

- Prisma

Only.

---

Routes may depend on:

- Controllers
- Middleware

Only.

---

Middleware may depend on:

- Shared
- Security
- Configuration

---

Engine may depend on:

- Shared

Only.

The Rule Engine must never depend on Express, Prisma, or frontend code.

---

Shared modules must never depend on feature modules.

---

Business logic must never directly access HTTP requests or responses.

---

Repositories must never contain business logic.

---

Controllers must never communicate directly with Prisma.

---

Services must never generate HTTP responses.

---

Database access must always go through repositories.

---

Validation must always occur before controller execution.

---

Authentication and authorization must complete before protected business logic executes.

---

# 10. Feature-Based Architecture

The backend is organized using a feature-based architecture. Each feature contains everything required for that specific domain, reducing coupling and improving maintainability.

Each feature is self-contained and communicates with other features only through documented services or shared modules.

## Standard Feature Structure

```text
feature/

controller.ts
service.ts
repository.ts
routes.ts
dto.ts
validator.ts
types.ts
```

### Controller

Responsible for:

- Receiving HTTP requests.
- Calling business services.
- Returning HTTP responses.
- Handling status codes.

Controllers never contain business logic.

---

### Service

Responsible for:

- Business logic.
- Validation after request validation.
- Rule execution.
- Transaction coordination.
- Calling repositories.

Services never communicate directly with Express.

---

### Repository

Responsible for:

- Database operations.
- Prisma queries.
- Transactions.
- Data persistence.

Repositories never contain business rules.

---

### DTO

Responsible for:

- Defining request and response objects.
- Providing a stable API contract.
- Reducing dependency between frontend and database models.

---

### Validator

Responsible for:

- Zod validation schemas.
- Request validation.
- Data sanitization.
- Type-safe parsing.

---

### Types

Responsible for:

- Feature-specific interfaces.
- Enumerations.
- Internal reusable types.

---

# 11. Authentication Architecture

Authentication is handled entirely by the backend.

The frontend never stores passwords or performs authentication logic.

## Authentication Flow

```text
Register

↓

Validate Request

↓

Hash Password

↓

Save User

↓

Success
```

---

```text
Login

↓

Validate Credentials

↓

Verify Password

↓

Generate Access Token

↓

Generate Refresh Token

↓

Return Tokens
```

---

```text
Protected Request

↓

Verify JWT

↓

Load User

↓

Authorization

↓

Execute Business Logic
```

---

```text
Refresh Token

↓

Validate Refresh Token

↓

Issue New Access Token

↓

Continue Session
```

---

## Authentication Components

Authentication consists of:

- JWT
- Refresh Tokens
- bcrypt
- Authorization Middleware
- Ownership Validation

---

## Password Security

Passwords are never stored in plain text.

Registration Flow

```text
Password

↓

bcrypt Hash

↓

Database
```

Login Flow

```text
Password

↓

bcrypt Compare

↓

Authentication Result
```

---

## Token Strategy

Two-token authentication is used.

### Access Token

Purpose

- Authenticate API requests.

Characteristics

- Short lifetime.
- Sent with every protected request.
- Digitally signed.

---

### Refresh Token

Purpose

- Generate new access tokens.

Characteristics

- Longer lifetime.
- Stored securely.
- Never used as an access credential.

---

# 12. Investigation Engine Architecture

The Investigation Engine is the core business component of the platform.

Its responsibility is to evaluate investigation quality rather than factual correctness.

The engine processes recorded investigation actions and generates educational feedback.

## Investigation Workflow

```text
Mission

↓

Player Actions

↓

Action Log

↓

Rule Engine

↓

Score Calculator

↓

Feedback Generator

↓

Investigation Report
```

---

## Responsibilities

The Investigation Engine is responsible for:

- Reading Action Logs.
- Executing investigation rules.
- Calculating category scores.
- Generating investigation summaries.
- Creating improvement suggestions.
- Producing Investigation Reports.

---

## Investigation Categories

The engine evaluates:

- Source Verification
- Evidence Collection
- Context Analysis
- Observation Skills
- Critical Thinking
- Reasoning Quality
- Verification Process
- Decision Justification

---

## Investigation Report

Every completed mission produces one Investigation Report.

The report contains:

- Overall Investigation Score.
- Category Scores.
- Investigation Strengths.
- Missed Opportunities.
- Improvement Suggestions.
- Educational Summary.

---

# 13. Rule Engine Architecture

The Rule Engine is completely deterministic.

It contains no randomness, machine learning, or artificial intelligence.

## Rule Execution

```text
Action Log

↓

Load Rules

↓

Execute Rules

↓

Category Scores

↓

Overall Score
```

---

## Rule Characteristics

Every rule:

- Has a unique identifier.
- Evaluates one investigation behaviour.
- Returns deterministic output.
- Never modifies previous results.
- Can be independently tested.

---

## Rule Categories

Examples include:

- Source Verification Rules
- Evidence Rules
- Context Rules
- Observation Rules
- Reasoning Rules
- Decision Rules
- Timeline Rules
- Completion Rules

---

## Rule Registration

Rules are registered once during application startup.

The Rule Engine loads the required rule set before evaluating an investigation.

---

## Deterministic Behaviour

Given:

- Same Rule Set
- Same Investigation Data
- Same Action Log

The engine must always produce:

- Same Category Scores.
- Same Final Score.
- Same Investigation Report.

---

# 14. Middleware Pipeline

Every request follows a predefined middleware pipeline.

```text
Incoming Request

↓

Request Logger

↓

Security Headers

↓

CORS

↓

Rate Limiter

↓

Request ID

↓

Authentication

↓

Authorization

↓

Validation

↓

Controller
```

Each middleware performs one isolated responsibility.

---

## Middleware Responsibilities

### Request Logger

- Logs request metadata.

---

### Security Middleware

- Applies security headers.

---

### CORS Middleware

- Restricts allowed origins.

---

### Rate Limiter

- Prevents abuse.

---

### Authentication Middleware

- Validates JWT.
- Loads authenticated user.

---

### Authorization Middleware

- Checks permissions.
- Validates ownership.

---

### Validation Middleware

- Validates request data.
- Rejects invalid payloads.

---

### Error Middleware

- Handles all application errors.
- Returns standardized responses.

---

# 15. Logging Architecture

Logging is centralized using Pino.

The backend generates structured logs for debugging, auditing, and monitoring.

## Log Categories

- Request Logs
- Error Logs
- Security Logs
- Investigation Logs
- Audit Logs

---

## Request Logging

Records:

- Method
- URL
- Response Time
- Status Code
- Request ID

---

## Security Logging

Records:

- Login Attempts
- Failed Authentication
- Permission Violations
- Rate Limit Events

---

## Investigation Logging

Records:

- Investigation Start
- Investigation Submission
- Rule Execution
- Report Generation

---

## Audit Logging

Records administrative actions that modify persistent data.

---

# 16. Error Handling

The backend uses centralized error handling.

Every error is converted into a consistent API response.

## Error Flow

```text
Error

↓

AppError

↓

Error Middleware

↓

JSON Response
```

---

## Error Categories

- Validation Errors
- Authentication Errors
- Authorization Errors
- Resource Not Found
- Conflict Errors
- Database Errors
- Internal Server Errors

---

## Error Response

Every error response contains:

- Success Flag
- Error Code
- Error Message
- Request ID

Sensitive implementation details are never returned to clients.

---

# 17. Configuration Management

Application configuration is isolated from business logic.

Configuration is loaded once during application startup.

Configuration includes:

- Environment Variables
- Database Connection
- JWT Configuration
- CORS
- Helmet
- Rate Limiting
- Logger
- Application Settings

Configuration files never contain business logic.

---

# 18. Team Ownership

The backend is developed collaboratively by three backend developers. Each member owns a clearly defined domain while following shared architectural standards.

Ownership ensures accountability, reduces merge conflicts, and promotes parallel development.

---

## Member 1 — Authentication & Security

### Primary Responsibilities

- Authentication
- Authorization
- Security Layer
- Middleware
- JWT
- Password Security

### Owned Modules

```text
src/features/auth/

src/security/

src/middleware/auth.middleware.ts

src/middleware/authorization.middleware.ts

src/middleware/security.middleware.ts

src/config/jwt.ts
```

### Deliverables

- Register
- Login
- Refresh Token
- Logout
- Password Hashing
- JWT Generation
- JWT Verification
- Protected Routes
- Role-Based Authorization
- Ownership Validation

---

## Member 2 — Database & REST API

### Primary Responsibilities

- Database
- Prisma
- REST APIs
- Repository Layer
- Data Persistence

### Owned Modules

```text
src/database/

src/features/users/

src/features/cases/

src/features/missions/

src/features/progress/

src/features/leaderboard/

prisma/
```

### Deliverables

- Prisma Schema
- Database Migrations
- Seed Data
- CRUD Operations
- API Endpoints
- Repository Layer
- Database Transactions

---

## Member 3 — Investigation Engine

### Primary Responsibilities

- Investigation Engine
- Rule Engine
- Report Generation
- Score Calculation

### Owned Modules

```text
src/engine/

src/features/investigation/
```

### Deliverables

- Rule Engine
- Rule Execution
- Investigation Evaluation
- Score Calculation
- Feedback Generator
- Investigation Report
- Action Logger

---

# 19. Folder Responsibilities

Each folder has a single purpose.

| Folder | Responsibility |
|---------|----------------|
| config | Application configuration |
| database | Database connection and Prisma client |
| engine | Investigation and Rule Engine |
| features | Feature modules |
| logger | Logging implementation |
| middleware | Request processing |
| routes | Route registration |
| security | Security utilities |
| shared | Reusable project components |
| prisma | Database schema and migrations |
| tests | Automated testing |
| docs | Project documentation |

No folder should contain unrelated functionality.

---

# 20. Shared Module Responsibilities

The `shared` module contains reusable code used across the backend.

## constants

Application constants.

Examples:

- API constants
- Authentication constants
- Role constants
- Game constants

---

## dto

Reusable request and response DTOs shared across multiple features.

---

## enums

Application enumerations.

Examples:

- Roles
- Status
- Investigation Types
- Permission Levels

---

## errors

Application error classes.

Examples:

- ValidationError
- UnauthorizedError
- ForbiddenError
- ConflictError
- NotFoundError

---

## interfaces

Reusable interfaces shared between features.

---

## types

Shared TypeScript types.

---

## utils

Pure utility functions.

Examples:

- Pagination
- Date formatting
- Response helpers
- Random ID generation

---

## validators

Reusable Zod validation schemas.

---

# 21. Coding Principles

The backend follows the following development rules.

## Controllers

Controllers:

- Receive requests.
- Call services.
- Return responses.

Controllers never:

- Query databases.
- Execute business logic.
- Generate JWTs.
- Hash passwords.

---

## Services

Services:

- Execute business logic.
- Coordinate repositories.
- Execute Rule Engine.
- Manage transactions.

Services never:

- Access HTTP objects.
- Generate HTTP responses.

---

## Repositories

Repositories:

- Execute Prisma queries.
- Persist data.
- Return entities.

Repositories never:

- Validate requests.
- Execute business rules.

---

## Middleware

Middleware:

- Processes requests before controllers.
- Never executes business logic.
- Never queries unrelated data.

---

## Rule Engine

The Rule Engine:

- Is deterministic.
- Contains no randomness.
- Contains no AI.
- Contains no machine learning.
- Contains no database queries.
- Depends only on investigation input.

---

# 22. Scalability Strategy

The backend is designed for gradual expansion.

Future additions should require minimal modification to existing modules.

Examples include:

- New investigation cases.
- Additional missions.
- New rule sets.
- New report types.
- Administrative dashboard.
- Analytics.
- Achievement system.

Existing modules should remain stable while new functionality is added through independent features.

---

# 23. Security Principles

Security is implemented throughout the backend rather than as a single feature.

The architecture follows these principles:

- Validate every request.
- Authenticate every protected request.
- Authorize every sensitive operation.
- Never trust client input.
- Store passwords only as bcrypt hashes.
- Keep JWT signing keys private.
- Never expose internal errors.
- Use parameterized database access through Prisma.
- Apply rate limiting to sensitive endpoints.
- Protect every investigation score on the server.

---

# 24. Development Workflow

Backend development follows a consistent workflow.

```text
Requirement

↓

Architecture

↓

Database Design

↓

API Contract

↓

Implementation

↓

Testing

↓

Code Review

↓

Merge

↓

Deployment
```

Every feature should follow this sequence.

Developers should avoid implementing functionality before its architecture and API contract are defined.

---

# 25. Architectural Decisions

The following decisions are considered permanent for Version 1.0.

| Decision | Rationale |
|----------|-----------|
| Feature-Based Architecture | Improves maintainability and modularity |
| Layered Architecture | Separates responsibilities |
| Express.js | Lightweight and widely supported |
| TypeScript | Strong type safety |
| PostgreSQL | Reliable relational database |
| Prisma | Type-safe ORM |
| JWT Authentication | Stateless authentication |
| bcrypt | Secure password hashing |
| Zod | Runtime validation |
| Deterministic Rule Engine | Transparent and reproducible evaluation |
| Backend-Authoritative Scoring | Prevents score manipulation |
| REST API | Simple client-server communication |

These decisions should remain unchanged unless there is a compelling architectural reason to revise them.

---

# 26. Conclusion

The Digital Detective backend architecture is designed to provide a secure, modular, maintainable, and scalable foundation for a browser-based media literacy investigation platform.

The architecture emphasizes clear separation of responsibilities, deterministic investigation evaluation, backend-authoritative processing, and secure data management. Every module has a defined purpose, every dependency follows a controlled direction, and every request passes through a standardized processing pipeline.

By combining feature-based organization, layered architecture, strong security practices, and reusable shared components, the backend supports collaborative development while remaining extensible for future enhancements.

This architecture serves as the implementation blueprint for all backend development and should be treated as the authoritative reference throughout the project lifecycle.

---

# Related Documents

- 01 – Executive Summary
- 02 – Software Requirements Specification
- 04 – Database Design
- 05 – API & Authentication
- 06 – Security & Deployment
- 07 – Development Guide

---

**End of Document**

**Document ID:** DD-BA-001

**Version:** 1.0.0

**Status:** Final