# Digital Detective

# Software Requirements Specification (SRS)

**Version:** 1.0.0

**Document ID:** DD-SRS-001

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

1. Introduction
2. Purpose
3. Scope
4. Stakeholders
5. System Overview
6. User Roles
7. Functional Requirements
8. Non-Functional Requirements

---

# 1. Introduction

The Software Requirements Specification (SRS) defines the complete functional and non-functional requirements for the Digital Detective platform.

It establishes a shared understanding of what the system must accomplish before implementation begins. The document serves as the primary reference for developers, testers, project supervisors, and future contributors.

This specification defines the expected behaviour of the application without describing implementation details. Technical implementation is covered in the Backend Architecture and Database Design documents.

---

# 2. Purpose

The purpose of Digital Detective is to provide an educational platform that teaches users how to investigate digital information using structured reasoning and evidence-based analysis.

Unlike traditional quiz-based learning systems, the platform evaluates the quality of a user's investigation process rather than whether the final conclusion matches a predefined answer.

The system is designed to encourage critical thinking, evidence verification, and logical reasoning through repeatable investigation workflows.

---

# 3. Scope

## 3.1 In Scope

The system shall provide:

- User registration and authentication.
- Secure login and session management.
- Investigation case management.
- Mission-based gameplay.
- Evidence collection.
- Action logging.
- Deterministic investigation evaluation.
- Investigation report generation.
- Player progress management.
- Leaderboard functionality.
- Administrative case management.
- Secure REST API.
- PostgreSQL database integration.
- Responsive web interface.

---

## 3.2 Out of Scope

The following features are not included in Version 1.0:

- Artificial Intelligence.
- Machine Learning.
- Large Language Models.
- Real-time multiplayer.
- Voice communication.
- Chat system.
- Mobile applications.
- Offline mode.
- Third-party authentication.
- Social media integration.
- Recommendation systems.
- Cloud synchronization across multiple providers.

These features may be considered in future releases.

---

# 4. Stakeholders

The project involves multiple stakeholder groups.

| Stakeholder | Responsibility |
|-------------|----------------|
| Players | Use the investigation platform |
| Development Team | Design, implement, and maintain the system |
| Project Supervisor | Review project progress and evaluate deliverables |
| University | Academic evaluation |
| Future Contributors | Extend and maintain the project |

---

# 5. System Overview

Digital Detective is a browser-based investigation platform built using a client-server architecture.

Players investigate fictional digital scenarios that may include:

- News articles
- Images
- Messages
- Social media posts
- Documents
- Conversations
- Witness statements
- Timelines
- Supporting evidence

During gameplay, every investigation action performed by the player is recorded.

Examples include:

- Opening evidence
- Reading documents
- Comparing sources
- Inspecting metadata
- Viewing timelines
- Recording observations
- Selecting conclusions
- Writing reasoning

At the completion of a mission, the backend processes the recorded Action Log using a deterministic Rule Engine.

The Rule Engine evaluates investigation quality by measuring investigation behaviours rather than the player's final conclusion.

The system generates an Investigation Report that includes:

- Category scores.
- Investigation strengths.
- Missed investigation opportunities.
- Suggested improvements.
- Overall investigation quality.

The report remains educational, objective, and reproducible.

---

# 6. User Roles

## 6.1 Player

The Player is the primary user of the application.

Responsibilities include:

- Registering an account.
- Logging into the platform.
- Playing investigation missions.
- Collecting evidence.
- Recording observations.
- Submitting investigations.
- Viewing investigation reports.
- Tracking personal progress.
- Viewing leaderboard rankings.

---

## 6.2 Administrator

The Administrator manages educational content.

Responsibilities include:

- Creating investigation cases.
- Managing missions.
- Managing evidence.
- Managing dialogue.
- Updating timelines.
- Publishing investigation content.
- Monitoring player activity.
- Maintaining system data.

Administrative functionality is intended for content management and is not the primary focus of Version 1.0.

---

# 7. Functional Requirements

## FR-01 User Registration

The system shall allow users to create an account using a unique email address and password.

Acceptance Criteria:

- Email must be unique.
- Password must satisfy security requirements.
- Passwords must never be stored in plain text.
- Successful registration creates a new user account.

---

## FR-02 User Authentication

The system shall authenticate registered users.

Acceptance Criteria:

- Secure login.
- JWT authentication.
- Refresh token support.
- Invalid credentials rejected.
- Protected resources require authentication.

---

## FR-03 Case Management

The system shall provide investigation cases.

Acceptance Criteria:

- Cases are stored in the database.
- Cases contain one or more missions.
- Cases are retrievable through the REST API.
- Players can only access published cases.

---

## FR-04 Mission Management

The system shall provide investigation missions.

Acceptance Criteria:

- Every mission belongs to one case.
- Every mission contains investigation content.
- Missions define objectives.
- Missions specify required evidence.

---

## FR-05 Evidence System

The system shall provide investigation evidence.

Acceptance Criteria:

- Evidence is viewable.
- Evidence contains metadata.
- Evidence belongs to missions.
- Evidence contributes to investigation scoring.

---

## FR-06 Action Logging

The system shall record every investigation action.

Acceptance Criteria:

The Action Log records:

- Action type.
- Timestamp.
- Target object.
- Mission identifier.
- Player identifier.
- Investigation context.

The Action Log becomes the authoritative input for investigation evaluation.

---

## FR-07 Investigation Evaluation

The system shall evaluate player investigations.

Acceptance Criteria:

- Evaluation is deterministic.
- Rule Engine executes predefined rules.
- Same Action Log always produces identical results.
- Evaluation occurs only on the backend.

---

## FR-08 Investigation Report

The system shall generate an educational Investigation Report.

Acceptance Criteria:

The report includes:

- Investigation Score.
- Category Scores.
- Strengths.
- Improvement Opportunities.
- Investigation Summary.

The report shall never indicate whether the player was "correct" or "incorrect."

---

## FR-09 Progress Tracking

The system shall save player progress.

Acceptance Criteria:

- Completed missions.
- Investigation history.
- Scores.
- Reports.
- Progress percentage.

---

## FR-10 Leaderboard

The system shall provide leaderboard rankings.

Acceptance Criteria:

- Rankings generated from server-authoritative scores.
- Client-submitted scores are ignored.
- Rankings update automatically after completed investigations.

---

# 8. Non-Functional Requirements

## NFR-01 Performance

- API responses should complete within acceptable response times.
- Investigation evaluation should execute efficiently.
- Database queries should use indexed fields where appropriate.

---

## NFR-02 Reliability

- Investigation results must be reproducible.
- Data persistence must prevent loss of player progress.
- Backend services should recover gracefully from recoverable failures.

---

## NFR-03 Maintainability

The software shall:

- Use modular architecture.
- Follow consistent coding standards.
- Maintain clear layer separation.
- Minimize coupling between modules.

---

## NFR-04 Scalability

The architecture shall support:

- Additional investigation cases.
- Additional missions.
- New rule sets.
- Future feature expansion without major redesign.

---

## NFR-05 Security

The system shall:

- Hash passwords using bcrypt.
- Authenticate users using JWT.
- Validate all requests.
- Prevent SQL Injection.
- Prevent Cross-Site Scripting.
- Restrict unauthorized resource access.
- Enforce secure communication using HTTPS in production.

---

## NFR-06 Usability

The application shall:

- Provide a responsive interface.
- Maintain consistent navigation.
- Present investigation reports in an understandable format.
- Minimize unnecessary user actions.

---

# 9. Use Case Specifications

## UC-01 User Registration

### Primary Actor

Player

### Description

A new user creates an account to access the Digital Detective platform.

### Preconditions

- User is not already registered.
- User has a valid email address.

### Main Flow

1. User opens the registration page.
2. User enters name, email, and password.
3. System validates the input.
4. Password is securely hashed.
5. User account is created.
6. System returns a successful response.

### Alternate Flow

- Email already exists.
- Invalid password.
- Invalid email format.

### Postconditions

- User account exists.
- User can log in.

---

## UC-02 User Login

### Primary Actor

Player

### Description

Allows a registered user to securely access the platform.

### Preconditions

- User account exists.

### Main Flow

1. User enters credentials.
2. Backend validates credentials.
3. JWT Access Token is generated.
4. Refresh Token is generated.
5. Authentication succeeds.

### Alternate Flow

- Invalid credentials.
- Locked account.
- Rate limit exceeded.

### Postconditions

- Authenticated session established.

---

## UC-03 Start Investigation

### Primary Actor

Player

### Description

Player begins a selected investigation mission.

### Preconditions

- User is authenticated.
- Mission exists.
- Mission is published.

### Main Flow

1. Player selects mission.
2. Backend loads mission.
3. Evidence is loaded.
4. Timeline is loaded.
5. Investigation begins.

### Postconditions

- Active investigation session created.

---

## UC-04 Complete Investigation

### Primary Actor

Player

### Description

Player submits the completed investigation.

### Main Flow

1. Action Log submitted.
2. Backend validates Action Log.
3. Rule Engine evaluates investigation.
4. Scores calculated.
5. Investigation Report generated.
6. Progress saved.
7. Leaderboard updated.

### Postconditions

- Investigation permanently recorded.

---

## UC-05 View Investigation Report

### Primary Actor

Player

### Description

Player views the generated investigation report.

### Main Flow

1. Player opens report.
2. Backend retrieves report.
3. Scores displayed.
4. Feedback displayed.
5. Player reviews improvements.

---

## UC-06 Continue Progress

### Primary Actor

Player

### Description

Player resumes previously saved progress.

### Main Flow

1. Player logs in.
2. Progress retrieved.
3. Current mission restored.

---

## UC-07 View Leaderboard

### Primary Actor

Player

### Description

Displays investigation rankings.

### Main Flow

1. Player requests leaderboard.
2. Backend retrieves rankings.
3. Rankings displayed.

---

# 10. User Stories

## Authentication

**US-01**

As a player,

I want to register,

so that I can access the platform.

---

**US-02**

As a player,

I want to securely log in,

so that my progress is protected.

---

## Investigation

**US-03**

As a player,

I want to investigate digital evidence,

so that I can develop critical thinking skills.

---

**US-04**

As a player,

I want every investigation step to be recorded,

so that my investigation process can be evaluated.

---

**US-05**

As a player,

I want to receive educational feedback,

so that I understand how to improve my investigation techniques.

---

## Progress

**US-06**

As a player,

I want my progress to be saved,

so that I can continue later.

---

**US-07**

As a player,

I want to compare my investigation performance,

so that I can measure improvement.

---

# 11. Business Rules

The following rules govern the behavior of the platform.

## BR-01

Every investigation must use deterministic evaluation.

---

## BR-02

Backend is the only authority that calculates official scores.

---

## BR-03

Client applications shall never submit official scores.

---

## BR-04

Every investigation action must be recorded before evaluation.

---

## BR-05

Every completed investigation generates exactly one Investigation Report.

---

## BR-06

Investigation Reports shall never state that the player is "correct" or "incorrect."

---

## BR-07

Scores evaluate investigation quality rather than final conclusions.

---

## BR-08

The same Action Log must always generate the same Investigation Report.

---

## BR-09

Only authenticated users may save investigation progress.

---

## BR-10

Players may only access their own investigation history.

---

# 12. System Constraints

The project operates under the following constraints.

## Technical Constraints

- Browser-based application.
- REST architecture.
- PostgreSQL database.
- Prisma ORM.
- TypeScript implementation.
- React frontend.
- Express backend.

---

## Security Constraints

- JWT authentication.
- Password hashing using bcrypt.
- HTTPS in production.
- Helmet security headers.
- Request validation.
- Authorization checks.
- Server-authoritative scoring.

---

## Project Constraints

- Six-member development team.
- Fifteen-day implementation schedule.
- Beginner development team.
- Deterministic scoring only.
- No Artificial Intelligence.
- No external scoring services.

---

# 13. Assumptions

The following assumptions are made during development.

- Users have internet connectivity.
- Modern web browsers are used.
- PostgreSQL remains available.
- Backend services remain online.
- Users provide truthful registration information.
- Cases are created by administrators.
- Investigation content is educational and fictional.

---

# 14. Acceptance Criteria

The project will be accepted when the following conditions are satisfied.

## Authentication

- User registration works.
- Login works.
- Protected routes require authentication.
- Unauthorized requests are rejected.

---

## Investigation

- Cases load correctly.
- Missions function correctly.
- Evidence is accessible.
- Action Log records every investigation action.

---

## Rule Engine

- Rule execution is deterministic.
- Investigation reports are reproducible.
- Category scores are calculated correctly.
- Feedback matches predefined rules.

---

## Database

- Player progress persists.
- Investigation reports are stored.
- Leaderboard updates correctly.

---

## Security

- Passwords are hashed.
- JWT authentication works.
- Requests are validated.
- SQL Injection prevented.
- XSS prevented.
- IDOR prevented.
- Unauthorized access blocked.

---

# 15. Requirement Prioritization

| Priority | Description |
|----------|-------------|
| Must Have | Authentication |
| Must Have | Investigation Engine |
| Must Have | Rule Engine |
| Must Have | REST API |
| Must Have | PostgreSQL Database |
| Must Have | Progress Tracking |
| Must Have | Investigation Reports |
| Must Have | Security Controls |
| Should Have | Leaderboard |
| Should Have | Administrative Case Management |
| Could Have | Advanced Analytics |
| Could Have | Additional Investigation Cases |
| Future | Multiplayer |
| Future | Mobile Application |
| Future | AI-Assisted Content Creation |

---

# 16. Requirement Traceability Matrix

| Requirement | Related Module |
|------------|----------------|
| FR-01 | Authentication |
| FR-02 | Authentication |
| FR-03 | Case Management |
| FR-04 | Mission Management |
| FR-05 | Evidence System |
| FR-06 | Action Logger |
| FR-07 | Investigation Engine |
| FR-08 | Report Generator |
| FR-09 | Progress Module |
| FR-10 | Leaderboard |
| NFR-01 | Backend Architecture |
| NFR-02 | Database |
| NFR-03 | Project Structure |
| NFR-04 | Modular Architecture |
| NFR-05 | Security Layer |
| NFR-06 | Frontend |

---

# 17. Conclusion

This Software Requirements Specification defines the functional and non-functional requirements for Digital Detective Version 1.0.

The requirements establish the baseline for the system architecture, database design, REST API, security implementation, and frontend development. All implementation decisions throughout the project shall remain consistent with this specification.

Any future changes to project functionality should be evaluated against this document before implementation to maintain architectural consistency and ensure that the educational objectives, security requirements, and deterministic investigation model remain unchanged.

---

**End of Document**

**Document ID:** DD-SRS-001

**Version:** 1.0.0

**Status:** Final