# Digital Detective

# Development Guide

**Version:** 1.0.0

**Document ID:** DD-DEV-001

**Project Type:** Browser-Based Media Literacy Investigation Platform

**Prepared By:** Digital Detective Development Team

**Status:** Final

**Last Updated:** July 2026

---

# Revision History

| Version | Date      | Author                 | Description     |
| ------- | --------- | ---------------------- | --------------- |
| 1.0.0   | July 2026 | Digital Detective Team | Initial Release |

---

# Table of Contents

1. Purpose
2. Project Setup
3. Technology Stack
4. Project Structure
5. Team Responsibilities
6. Development Workflow
7. Git Workflow
8. Branch Strategy
9. Commit Convention
10. Coding Standards
11. Naming Conventions
12. Code Review Checklist
13. Testing Guidelines
14. Debugging Guidelines
15. Project Timeline
16. Best Practices
17. Conclusion

---

# 1. Purpose

This document defines the development standards, workflow, and collaboration guidelines for the Digital Detective project.

Every team member should follow this guide to ensure consistency, maintainability, and efficient collaboration.

---

# 2. Project Setup

## Prerequisites

Install the following software:

- Node.js (LTS)
- Git
- Visual Studio Code or equivalent IDE
- PostgreSQL (or Neon PostgreSQL)
- npm

---

## Installation

Clone the repository.

```bash
git clone <repository-url>
```

Move into the backend directory.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Copy the environment file.

```bash
cp .env.example .env
```

Generate the Prisma Client.

```bash
npx prisma generate
```

Run database migrations.

```bash
npx prisma migrate dev
```

Seed the database.

```bash
npm run prisma:seed
```

Start the development server.

```bash
npm run dev
```

---

# 3. Technology Stack

| Category         | Technology |
| ---------------- | ---------- |
| Runtime          | Node.js    |
| Language         | TypeScript |
| Framework        | Express.js |
| Database         | PostgreSQL |
| ORM              | Prisma     |
| Authentication   | JWT        |
| Password Hashing | bcrypt     |
| Validation       | Zod        |
| Logging          | Pino       |
| Security         | Helmet     |
| Testing          | Vitest     |

---

# 4. Project Structure

```text
backend/

docs/
prisma/
scripts/
src/
tests/

package.json
tsconfig.json
.env.example
```

Each folder has a single responsibility.

Developers should not introduce unrelated functionality into existing modules.

---

# 5. Team Responsibilities

## Member 1

Authentication & Security

Responsibilities:

- Authentication
- Authorization
- Security
- Middleware
- JWT
- Password Hashing

---

## Member 2

Database & REST API

Responsibilities:

- Prisma
- PostgreSQL
- Repository Layer
- CRUD APIs
- Progress
- Leaderboard

---

## Member 3

Investigation Engine

Responsibilities:

- Rule Engine
- Investigation Engine
- Score Calculation
- Feedback Generation
- Reports

---

# 6. Development Workflow

Every feature follows the same workflow.

```text
Requirement

↓

Architecture

↓

Database

↓

API Design

↓

Implementation

↓

Testing

↓

Code Review

↓

Merge
```

Developers should complete one stage before moving to the next.

---

# 7. Git Workflow

Always pull the latest changes before starting work.

```bash
git pull origin main
```

Create a feature branch.

```bash
git checkout -b feature/<feature-name>
```

After completing the work:

```bash
git add .
```

```bash
git commit
```

```bash
git push
```

Merge only after review.

---

# 8. Branch Strategy

Use the following naming convention.

```text
main

feature/auth

feature/database

feature/investigation

feature/api

feature/security

bugfix/login

hotfix/token
```

Never develop directly on the `main` branch.

---

# 9. Commit Convention

Use Conventional Commits.

Examples:

```text
feat: implement login endpoint

fix: resolve JWT validation issue

docs: update backend architecture

refactor: simplify investigation service

test: add authentication tests

chore: update dependencies
```

Commit messages should be short, descriptive, and use the imperative mood.

---

# 10. Coding Standards

Follow these principles throughout the project.

- Use TypeScript strict mode.
- Prefer interfaces for object contracts.
- Keep functions focused on a single responsibility.
- Avoid duplicated code.
- Do not use `any` unless absolutely necessary.
- Validate all external input.
- Handle all expected errors.
- Use dependency injection through module imports where appropriate.
- Keep controllers thin and services focused on business logic.

---

## Layer Rules

Controllers:

- Receive requests.
- Call services.
- Return responses.

Services:

- Execute business logic.
- Coordinate repositories.

Repositories:

- Access Prisma only.

Middleware:

- Process requests.
- Do not contain business logic.

---

# 11. Naming Conventions

## Files

Use camelCase.

Examples:

```text
auth.service.ts

user.repository.ts

mission.controller.ts
```

---

## Classes

Use PascalCase.

```text
AuthService

UserRepository

RuleEngine
```

---

## Variables

Use camelCase.

```text
userId

missionScore

currentAttempt
```

---

## Constants

Use UPPER_SNAKE_CASE.

```text
MAX_LOGIN_ATTEMPTS

DEFAULT_PAGE_SIZE
```

---

## Enums

Use PascalCase.

```text
UserRole

MissionStatus
```

---

# 12. Code Review Checklist

Before merging, verify:

- Code builds successfully.
- TypeScript errors resolved.
- Lint passes.
- Formatting applied.
- Tests pass.
- No secrets committed.
- Error handling implemented.
- Validation present.
- Documentation updated if required.

---

# 13. Testing Guidelines

Test the following areas:

- Authentication
- Authorization
- REST API
- Rule Engine
- Investigation Engine
- Database Repositories
- Validation
- Error Handling

Run the verification command before every push.

```bash
npm run verify
```

---

# 14. Debugging Guidelines

If an issue occurs:

1. Reproduce the issue.
2. Check server logs.
3. Verify request payload.
4. Verify database state.
5. Confirm environment variables.
6. Review recent commits.
7. Write a test to prevent regression.

Avoid fixing issues without understanding the root cause.

---

# 15. Project Timeline

## Phase 0

- Repository
- Project Structure
- Tooling
- Documentation

---

## Phase 1

- Express
- Prisma
- Configuration
- Health Check

---

## Phase 2

- Authentication
- Authorization
- User Management

---

## Phase 3

- Cases
- Missions
- Progress
- Leaderboard

---

## Phase 4

- Investigation Engine
- Rule Engine
- Reports

---

## Phase 5

- Testing
- Security Review
- Deployment
- Final Documentation

---

# 16. Best Practices

- Keep modules small.
- Write readable code.
- Prefer composition over duplication.
- Document architectural decisions.
- Use meaningful names.
- Keep business logic out of controllers.
- Never trust client input.
- Protect sensitive information.
- Review code before merging.
- Keep documentation synchronized with implementation.

---

# 17. Conclusion

This Development Guide establishes the standards and workflow for building and maintaining the Digital Detective backend.

By following consistent architectural principles, coding standards, Git practices, and testing procedures, the development team can collaborate effectively while maintaining a secure, modular, and maintainable codebase.

All contributors should use this guide together with the Backend Architecture, Database Design, API & Authentication, and Security documents throughout the project lifecycle.

---

# Related Documents

- 01 – Executive Summary
- 02 – Software Requirements Specification
- 03 – Backend Architecture
- 04 – Database Design
- 05 – API & Authentication
- 06 – Security & Deployment

---

**End of Document**

**Document ID:** DD-DEV-001

**Version:** 1.0.0

**Status:** Final
