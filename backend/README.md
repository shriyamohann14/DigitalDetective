# Digital Detective Backend

Backend service for **Digital Detective**, a browser-based media literacy investigation platform. The backend provides secure authentication, investigation processing, deterministic rule evaluation, player progress tracking, leaderboard management, and REST APIs for the frontend application.

---

## Status

Current Phase: Phase 0 — Project Foundation

- Project structure established
- Tooling configured
- Documentation completed
- Backend implementation pending

---

## Technology Stack

| Category         | Technology                  |
| ---------------- | --------------------------- |
| Runtime          | Node.js 22+                 |
| Language         | TypeScript                  |
| Framework        | Express.js                  |
| Database         | PostgreSQL (Neon)           |
| ORM              | Prisma                      |
| Authentication   | JWT + Refresh Tokens        |
| Password Hashing | bcrypt                      |
| Validation       | Zod                         |
| Logging          | Pino                        |
| Security         | Helmet, CORS, Rate Limiting |
| Testing          | Vitest                      |

---

# Prerequisites

- Node.js 22 or later
- npm
- PostgreSQL (Neon recommended)

---

# Installation

Install project dependencies.

```bash
npm install
```

---

# Environment Configuration

Create a local environment file.

```bash
cp .env.example .env
```

Update all required values inside `.env`.

---

# Database Setup

Generate the Prisma Client.

```bash
npm run prisma:generate
```

Run database migrations.

```bash
npm run prisma:migrate
```

Seed the database.

```bash
npm run prisma:seed
```

---

# Running the Application

Start the development server.

```bash
npm run dev
```

Build the project.

```bash
npm run build
```

Run the production build.

```bash
npm start
```

---

# Quality Checks

Run tests.

```bash
npm test
```

Type checking.

```bash
npm run typecheck
```

Lint the project.

```bash
npm run lint
```

Automatically fix lint issues.

```bash
npm run lint:fix
```

Format the project.

```bash
npm run format
```

Check formatting.

```bash
npm run format:check
```

Run the complete verification pipeline.

```bash
npm run verify
```

---

# Project Structure

```text
backend/
├── docs/
├── prisma/
├── scripts/
├── src/
├── tests/
├── .editorconfig
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── LICENSE
├── package.json
├── README.md
└── tsconfig.json
```

---

# Documentation

| Document                                  | Description                                |
| ----------------------------------------- | ------------------------------------------ |
| 01-Executive-Summary.md                   | Project overview                           |
| 02-Software-Requirements-Specification.md | Functional and non-functional requirements |
| 03-Backend-Architecture.md                | Backend architecture                       |
| 04-Database-Design.md                     | Database design                            |
| 05-API-and-Authentication.md              | REST API and authentication                |
| 06-Security-and-Deployment.md             | Security and deployment                    |
| 07-Development-Guide.md                   | Development workflow                       |

---

# Development Workflow

Development follows the following phases.

1. Project Foundation
2. Database
3. Authentication
4. REST APIs
5. Investigation Engine
6. Testing
7. Deployment

---

# License

This project is licensed under the MIT License.
