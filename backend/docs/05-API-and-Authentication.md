# Digital Detective

# API & Authentication

**Version:** 1.0.0

**Document ID:** DD-API-001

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

1. API Overview
2. REST Design Principles
3. API Versioning
4. Authentication Architecture
5. Authorization Model
6. JWT Authentication
7. Refresh Token Flow
8. Request & Response Standards
9. API Endpoints
10. Validation Rules

---

# 1. API Overview

Digital Detective exposes a RESTful API that enables communication between the frontend application and the backend services.

The backend is the authoritative source for all business logic, authentication, authorization, investigation evaluation, and data persistence.

Clients interact with the system exclusively through documented API endpoints.

---

# 2. REST Design Principles

The API follows standard REST principles.

## Stateless

Each request contains all information required for processing.

The server does not maintain client state between requests.

---

## Resource-Oriented

Endpoints represent resources rather than actions.

Examples

```text
/users

/cases

/missions

/investigations

/reports
```

---

## HTTP Methods

| Method | Purpose |
|----------|----------|
| GET | Retrieve resources |
| POST | Create resources |
| PUT | Replace resources |
| PATCH | Update resources |
| DELETE | Remove resources |

---

## JSON Communication

All requests and responses use JSON.

```http
Content-Type: application/json
```

---

# 3. API Versioning

Every endpoint begins with the API version.

```text
/api/v1
```

Example

```text
/api/v1/auth/login
```

Future breaking changes will introduce:

```text
/api/v2
```

---

# 4. Authentication Architecture

Authentication is entirely backend-controlled.

The backend is responsible for:

- Registering users
- Authenticating users
- Generating JWTs
- Verifying JWTs
- Issuing Refresh Tokens
- Revoking Sessions

The frontend only stores tokens securely and sends authenticated requests.

---

## Authentication Flow

```text
Register

↓

Login

↓

Access Token

+

Refresh Token

↓

Authenticated Requests

↓

Refresh

↓

Logout
```

---

# 5. Authorization Model

Authorization determines whether an authenticated user can perform a requested action.

Authorization occurs after successful authentication.

The backend validates:

- User identity
- User role
- Resource ownership

Only authorized requests proceed to business logic.

---

## User Roles

| Role | Permissions |
|------|-------------|
| Player | Gameplay and personal data |
| Administrator | Content management |

---

## Protected Resources

Examples include:

- Player Progress
- Investigation Reports
- Leaderboards
- Administrative APIs

---

# 6. JWT Authentication

Digital Detective uses JSON Web Tokens for stateless authentication.

## Access Token

Purpose

Authenticate API requests.

Characteristics

- Short-lived
- Digitally signed
- Sent with every protected request

---

## Authorization Header

```http
Authorization: Bearer <access_token>
```

---

## Refresh Token

Purpose

Generate new Access Tokens without requiring the user to log in again.

Characteristics

- Long-lived
- Stored securely
- Never used to access protected APIs

---

## Token Lifecycle

```text
Login

↓

Generate Access Token

↓

Generate Refresh Token

↓

Access Protected APIs

↓

Access Token Expires

↓

Refresh Token

↓

New Access Token
```

---

# 7. Refresh Token Flow

```text
Login

↓

Receive Refresh Token

↓

Store Securely

↓

Access Token Expires

↓

POST /auth/refresh

↓

Validate Refresh Token

↓

Issue New Access Token

↓

Continue Session
```

---

## Logout

Logout invalidates the refresh token.

After logout:

- Access Token expires naturally.
- Refresh Token becomes unusable.

---

# 8. Request Standards

Every request follows a consistent structure.

---

## Headers

```http
Content-Type: application/json
```

Protected routes additionally require

```http
Authorization: Bearer <token>
```

---

## Body

Only validated JSON objects are accepted.

Unexpected fields are rejected.

---

## Query Parameters

Used for:

- Pagination
- Sorting
- Filtering

---

## URL Parameters

Used for unique resource identifiers.

Example

```text
/users/{id}
```

---

# 9. Response Standards

Every successful response follows the same format.

```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
```

---

Errors follow a standardized format.

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed."
  }
}
```

This consistency simplifies frontend integration.

---

# 10. API Endpoints

## Authentication

| Method | Endpoint | Authentication |
|---------|----------|----------------|
| POST | /auth/register | Public |
| POST | /auth/login | Public |
| POST | /auth/refresh | Public |
| POST | /auth/logout | Authenticated |

---

## Users

| Method | Endpoint | Authentication |
|---------|----------|----------------|
| GET | /users/profile | Authenticated |
| PATCH | /users/profile | Authenticated |

---

## Cases

| Method | Endpoint |
|----------|----------|
| GET | /cases |
| GET | /cases/:id |

---

## Missions

| Method | Endpoint |
|----------|----------|
| GET | /missions/:id |

---

## Investigation

| Method | Endpoint |
|----------|----------|
| POST | /investigations/start |
| POST | /investigations/action |
| POST | /investigations/submit |
| GET | /investigations/:id/report |

---

## Progress

| Method | Endpoint |
|----------|----------|
| GET | /progress |
| GET | /progress/statistics |

---

## Leaderboard

| Method | Endpoint |
|----------|----------|
| GET | /leaderboard |

---

# 11. Validation Rules

Every request entering the backend is validated using Zod.

Validation includes:

- Required fields
- Email format
- Password requirements
- Identifier format
- Numeric ranges
- Enumeration values
- String lengths

Invalid requests never reach business logic.

---

# 12. Endpoint Specifications

This section defines the behavior of every public API endpoint.

---

## Authentication Module

### Register User

**POST**

```http
/api/v1/auth/register
```

Authentication

```text
Public
```

Purpose

Creates a new player account.

Required Fields

- Full Name
- Email
- Password

Success Response

```http
201 Created
```

Possible Errors

```http
400 Bad Request

409 Conflict
```

---

### Login

**POST**

```http
/api/v1/auth/login
```

Authentication

```text
Public
```

Purpose

Authenticates a registered user.

Required Fields

- Email
- Password

Success Response

```http
200 OK
```

Returns

- Access Token
- Refresh Token
- User Information

Possible Errors

```http
400 Bad Request

401 Unauthorized

429 Too Many Requests
```

---

### Refresh Token

**POST**

```http
/api/v1/auth/refresh
```

Purpose

Issues a new Access Token.

Authentication

Refresh Token Required.

Success Response

```http
200 OK
```

Possible Errors

```http
401 Unauthorized
```

---

### Logout

**POST**

```http
/api/v1/auth/logout
```

Purpose

Terminates the current session.

Authentication

Required.

Success Response

```http
200 OK
```

---

# User Module

---

### Get Profile

**GET**

```http
/api/v1/users/profile
```

Authentication

Required.

Returns

Current authenticated user.

---

### Update Profile

**PATCH**

```http
/api/v1/users/profile
```

Authentication

Required.

Updates

- Name
- Profile information

Email and password are managed through dedicated authentication endpoints.

---

# Case Module

---

### Get All Cases

**GET**

```http
/api/v1/cases
```

Returns

Published investigation cases.

Supports

- Pagination
- Sorting
- Filtering

---

### Get Case

**GET**

```http
/api/v1/cases/:caseId
```

Returns

Single investigation case.

---

# Mission Module

---

### Get Mission

**GET**

```http
/api/v1/missions/:missionId
```

Returns

Complete mission information.

Including

- Objectives
- Evidence
- Dialogue
- Timeline

---

# Investigation Module

---

### Start Investigation

**POST**

```http
/api/v1/investigations/start
```

Authentication

Required.

Creates a Mission Attempt.

---

### Record Action

**POST**

```http
/api/v1/investigations/action
```

Authentication

Required.

Purpose

Stores one investigation action.

Examples

- View Evidence
- Compare Sources
- Open Timeline
- Record Observation

---

### Submit Investigation

**POST**

```http
/api/v1/investigations/submit
```

Authentication

Required.

Purpose

Finalizes the investigation.

Backend performs

- Rule Execution
- Score Calculation
- Report Generation
- Progress Update
- Leaderboard Update

---

### Get Investigation Report

**GET**

```http
/api/v1/investigations/:attemptId/report
```

Returns

Generated Investigation Report.

---

# Progress Module

---

### Get Progress

**GET**

```http
/api/v1/progress
```

Returns

Player progress.

---

### Get Statistics

**GET**

```http
/api/v1/progress/statistics
```

Returns

Player statistics.

Examples

- Completed Missions
- Average Score
- Total Investigations

---

# Leaderboard Module

---

### Get Leaderboard

**GET**

```http
/api/v1/leaderboard
```

Returns

Leaderboard rankings.

Supports pagination.

---

# 13. HTTP Status Codes

The API uses standard HTTP status codes.

| Status | Meaning |
|---------|----------|
| 200 | Request Successful |
| 201 | Resource Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource Not Found |
| 409 | Conflict |
| 422 | Validation Failed |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

# 14. Error Codes

Application errors use standardized error codes.

| Code | Description |
|------|-------------|
| VALIDATION_ERROR | Invalid request |
| INVALID_CREDENTIALS | Incorrect login |
| TOKEN_EXPIRED | Access token expired |
| INVALID_TOKEN | Invalid JWT |
| ACCESS_DENIED | Authorization failed |
| RESOURCE_NOT_FOUND | Resource unavailable |
| DUPLICATE_RESOURCE | Duplicate data |
| RATE_LIMIT_EXCEEDED | Too many requests |
| INTERNAL_SERVER_ERROR | Unexpected server error |

---

# 15. Pagination

Endpoints returning collections support pagination.

Query Parameters

```text
page

limit
```

Example

```http
GET /api/v1/cases?page=1&limit=10
```

---

# 16. Sorting

Sorting is performed using query parameters.

Example

```http
GET /api/v1/leaderboard?sort=score
```

Supported directions

```text
asc

desc
```

---

# 17. Filtering

Filtering reduces returned data.

Examples

```http
GET /cases?difficulty=easy

GET /cases?status=published

GET /leaderboard?season=current
```

Filtering is performed on the server.

---

# 18. API Security

The API follows secure-by-default principles.

Security measures include:

- HTTPS in production.
- JWT authentication.
- Refresh token authentication.
- Password hashing with bcrypt.
- Helmet security headers.
- CORS restrictions.
- Request validation using Zod.
- Rate limiting.
- Server-authoritative scoring.
- Prisma parameterized queries.
- Standardized error responses.

The client is never trusted.

---

# 19. API Design Guidelines

The following conventions apply throughout the API.

## Naming

- Use plural resource names.
- Use lowercase URLs.
- Use kebab-case where required.

Examples

```text
/users

/cases

/investigations
```

---

## JSON Format

All responses return JSON.

---

## Stateless Requests

Each request contains all required authentication and request data.

---

## Consistent Responses

Every endpoint follows the same response structure.

---

## Versioned Endpoints

Every endpoint begins with:

```text
/api/v1
```

---

## Validation First

Every request is validated before entering business logic.

---

## Authorization

Authentication alone is insufficient.

Protected resources require authorization and ownership verification.

---

## Idempotency

GET requests never modify server state.

DELETE operations should be safe to repeat.

PATCH operations modify only specified fields.

---

# 20. API Development Workflow

Every new endpoint follows the same implementation sequence.

```text
Define Requirement

↓

Design Endpoint

↓

Create DTO

↓

Create Validator

↓

Implement Controller

↓

Implement Service

↓

Implement Repository

↓

Add Route

↓

Test Endpoint

↓

Document Endpoint
```

This workflow ensures consistency across all backend modules.

---

# 21. Summary

The Digital Detective API provides a secure, versioned, and consistent interface between the frontend and backend.

Authentication is based on JWT and Refresh Tokens, while authorization ensures users can only access permitted resources. Standardized request validation, response formats, HTTP status codes, and error handling simplify frontend integration and backend maintenance.

By following REST principles, enforcing backend-authoritative processing, and maintaining strict security controls, the API forms a reliable communication layer for the entire Digital Detective platform.

---

# Related Documents

- 01 – Executive Summary
- 02 – Software Requirements Specification
- 03 – Backend Architecture
- 04 – Database Design
- 06 – Security & Deployment
- 07 – Development Guide

---

**End of Document**

**Document ID:** DD-API-001

**Version:** 1.0.0

**Status:** Final