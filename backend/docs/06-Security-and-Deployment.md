# Digital Detective

# Security & Deployment

**Version:** 1.0.0

**Document ID:** DD-SEC-001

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

1. Security Overview
2. Security Principles
3. Authentication Security
4. Authorization Security
5. Input Validation
6. API Security
7. Database Security
8. Application Security
9. Logging & Monitoring
10. Deployment Architecture
11. Environment Configuration
12. Deployment Workflow
13. Backup & Recovery
14. Security Checklist
15. Conclusion

---

# 1. Security Overview

Security is integrated into every layer of the Digital Detective backend.

Rather than relying on a single security mechanism, the application follows a defense-in-depth approach where multiple security controls work together to protect user accounts, investigation data, and backend services.

Security is enforced throughout authentication, authorization, request validation, business logic, database access, and deployment.

---

# 2. Security Principles

The backend follows the following principles.

- Never trust client input.
- Validate every request.
- Authenticate every protected endpoint.
- Authorize every sensitive operation.
- Protect confidential information.
- Apply least privilege.
- Fail securely.
- Keep secrets outside source code.
- Log important security events.
- Protect investigation scores on the server.

---

# 3. Authentication Security

Authentication uses JWT Access Tokens and Refresh Tokens.

## Password Security

Passwords are:

- Hashed using bcrypt.
- Never stored in plain text.
- Never returned through the API.

---

## Access Tokens

Access Tokens:

- Authenticate API requests.
- Have a short lifetime.
- Are digitally signed.

---

## Refresh Tokens

Refresh Tokens:

- Create new Access Tokens.
- Have a longer lifetime.
- Are securely stored.
- Are invalidated during logout.

---

# 4. Authorization Security

Authentication verifies identity.

Authorization verifies permissions.

Authorization checks include:

- User role.
- Resource ownership.
- Route permissions.

Players cannot access data belonging to other users.

Administrative endpoints require administrator privileges.

---

# 5. Input Validation

Every request is validated using Zod.

Validation includes:

- Required fields.
- Email format.
- Password complexity.
- Identifier validation.
- String length.
- Numeric ranges.
- Enum validation.

Invalid requests are rejected before reaching business logic.

---

# 6. API Security

The REST API implements multiple security controls.

## HTTPS

All production communication uses HTTPS.

---

## Helmet

Helmet applies secure HTTP headers.

Examples include:

- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options
- Referrer Policy

---

## CORS

Only approved frontend origins are permitted.

Unauthorized origins are rejected.

---

## Rate Limiting

Sensitive endpoints are protected.

Examples:

- Login
- Register
- Refresh Token

Rate limiting helps prevent brute-force attacks.

---

## Request Size Limits

Request payloads should be limited to prevent abuse.

---

# 7. Database Security

The backend communicates with PostgreSQL using Prisma.

Security practices include:

- Parameterized queries.
- Connection encryption.
- Restricted database credentials.
- Foreign key constraints.
- Transactions.
- Password hash storage.
- Refresh token hash storage.

Database credentials are stored only in environment variables.

---

# 8. Application Security

The backend protects against common web vulnerabilities.

| Threat | Protection |
|---------|------------|
| SQL Injection | Prisma ORM |
| Cross-Site Scripting | Input validation and output encoding |
| Cross-Site Request Forgery | Token-based authentication |
| Brute Force | Rate limiting |
| Broken Authentication | JWT + bcrypt |
| Broken Authorization | Ownership validation |
| Information Disclosure | Generic error responses |
| Insecure Configuration | Environment variables |

---

# 9. Logging & Monitoring

Important events are logged.

Examples include:

- Login attempts.
- Failed authentication.
- Permission failures.
- Investigation submissions.
- Server errors.
- Administrative actions.

Sensitive information such as passwords and JWTs must never be logged.

---

# 10. Deployment Architecture

The application consists of three deployment components.

```text
Frontend

↓

Vercel

↓

HTTPS

↓

Render Backend

↓

Prisma

↓

Neon PostgreSQL
```

Each component is independently deployable.

---

# 11. Environment Configuration

Application secrets are stored in environment variables.

Examples include:

- Database URL.
- JWT Keys.
- Token lifetime.
- CORS origins.
- Port.
- Log level.

Environment files are never committed to version control.

---

# 12. Deployment Workflow

The recommended deployment sequence is:

```text
Push Repository

↓

Install Dependencies

↓

Configure Environment Variables

↓

Run Database Migrations

↓

Generate Prisma Client

↓

Deploy Backend

↓

Deploy Frontend

↓

Verify Health Check
```

Deployment should be performed only after successful local testing.

---

# 13. Backup & Recovery

Production data should be protected.

Recommended practices include:

- Scheduled database backups.
- Migration version control.
- Secure storage of backups.
- Periodic recovery testing.

Recovery procedures should restore the application to a consistent state with minimal downtime.

---

# 14. Security Checklist

Before deployment, verify the following.

## Authentication

- Password hashing enabled.
- JWT configured.
- Refresh tokens working.

---

## Authorization

- Protected routes secured.
- Ownership validation implemented.

---

## API

- HTTPS enabled.
- Helmet enabled.
- CORS configured.
- Rate limiting enabled.
- Request validation enabled.

---

## Database

- Environment variables configured.
- Prisma migrations applied.
- Foreign keys active.

---

## Logging

- Request logging enabled.
- Error logging enabled.
- Security logging enabled.

---

## Deployment

- Production environment configured.
- Secrets stored securely.
- Health endpoint accessible.

---

# 15. Conclusion

Security is a foundational aspect of the Digital Detective backend architecture.

By combining secure authentication, strict authorization, request validation, protected database access, structured logging, and secure deployment practices, the application provides a reliable platform for educational investigations while maintaining the integrity, confidentiality, and availability of user data.

Future enhancements should continue following these security principles to ensure that new features remain consistent with the overall architecture.

---

# Related Documents

- 01 – Executive Summary
- 02 – Software Requirements Specification
- 03 – Backend Architecture
- 04 – Database Design
- 05 – API & Authentication
- 07 – Development Guide

---

**End of Document**

**Document ID:** DD-SEC-001

**Version:** 1.0.0

**Status:** Final