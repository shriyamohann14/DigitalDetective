# Digital Detective

## Executive Summary

**Version:** 1.0.0

**Document ID:** DD-ES-001

**Project Type:** Browser-Based Media Literacy Investigation Platform

**Repository:** Private GitHub Repository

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
2. Project Overview
3. Problem Statement
4. Product Vision
5. Educational Philosophy
6. Project Objectives
7. Scope
8. Project Constraints

---

# 1. Purpose

The purpose of this document is to provide a high-level overview of the Digital Detective project, its objectives, architecture, scope, and development strategy. It serves as the primary reference for understanding the overall direction of the project before reviewing the detailed technical documentation.

This document is intended for project members, supervisors, reviewers, and future contributors who require a concise understanding of the system without examining implementation details.

---

# 2. Project Overview

Digital Detective is a browser-based educational platform designed to improve media literacy through interactive investigations.

Instead of teaching users what information is correct or incorrect, the platform teaches them how to critically investigate digital information using structured reasoning and evidence-based analysis.

Players are presented with fictional investigation scenarios involving online claims, articles, conversations, images, and digital evidence. During each investigation, every action performed by the player is recorded and evaluated by a deterministic backend rule engine.

The platform assesses the investigation process rather than the final conclusion. Players receive constructive feedback explaining the strengths and weaknesses of their investigative approach, encouraging systematic reasoning rather than memorization.

Digital Detective is designed as an educational software system rather than an artificial intelligence application. All scoring decisions are deterministic, reproducible, and fully controlled by the backend.

---

# 3. Problem Statement

The rapid growth of digital communication has significantly increased the spread of misinformation, manipulated media, misleading headlines, and unverified online content.

Many educational platforms address this problem using quizzes that require users to identify whether a statement is "true" or "false." While effective for memorization, this approach does not teach users how to investigate unfamiliar information independently.

Real-world information verification requires users to:

- Evaluate evidence from multiple sources.
- Verify publication dates and context.
- Identify missing or conflicting information.
- Compare claims against supporting evidence.
- Consider alternative explanations.
- Document reasoning before reaching conclusions.

These investigative skills cannot be effectively developed through answer-based assessments alone.

Digital Detective addresses this limitation by evaluating the quality of a user's investigation process instead of judging whether the user's final conclusion matches a predefined answer.

---

# 4. Product Vision

The vision of Digital Detective is to become a practical learning platform that develops critical investigation skills through structured, repeatable, and evidence-driven investigations.

The platform aims to provide an environment where users learn to:

- Investigate before believing.
- Verify information before sharing.
- Support conclusions using evidence.
- Develop logical reasoning habits.
- Recognize incomplete or unreliable information.
- Improve investigative techniques through continuous feedback.

Digital Detective emphasizes process-oriented learning rather than answer-oriented assessment.

The platform is designed so that identical investigation actions always produce identical evaluation results, ensuring fairness, transparency, and reproducibility.

---

# 5. Educational Philosophy

Digital Detective follows a process-based educational model.

Traditional learning systems often reward users for selecting the correct answer. While this approach measures factual knowledge, it rarely measures investigative ability.

Digital Detective instead evaluates the quality of the investigation itself.

The system rewards behaviors such as:

- Gathering sufficient evidence.
- Comparing multiple sources.
- Verifying context.
- Considering alternative explanations.
- Following logical investigation sequences.
- Demonstrating consistent reasoning.

The platform intentionally avoids providing binary judgments such as "Correct" or "Incorrect." Instead, it produces investigation reports that explain how effectively the user investigated the available information.

This approach encourages continuous improvement and develops transferable investigative skills that can be applied beyond the platform.

---

# 6. Project Objectives

## 6.1 Educational Objectives

- Improve digital media literacy.
- Encourage evidence-based reasoning.
- Develop structured investigation habits.
- Teach responsible information verification.
- Promote analytical thinking.

---

## 6.2 Technical Objectives

- Build a secure client-server application.
- Implement deterministic backend evaluation.
- Ensure reproducible investigation results.
- Maintain clean software architecture.
- Provide scalable and maintainable backend services.

---

## 6.3 Security Objectives

- Protect user accounts using secure authentication.
- Prevent unauthorized access to protected resources.
- Ensure server-authoritative investigation scoring.
- Validate all client requests.
- Protect application data using modern backend security practices.

---

## 6.4 Software Engineering Objectives

- Follow modular software architecture.
- Separate business logic from presentation.
- Maintain clear layer boundaries.
- Support collaborative development.
- Produce maintainable and extensible source code.

---

# 7. Project Scope

## 7.1 In Scope

The project includes:

- User authentication.
- Secure account management.
- Browser-based gameplay.
- Investigation case management.
- Evidence collection.
- Mission progression.
- Rule-based investigation evaluation.
- Deterministic score calculation.
- Investigation feedback generation.
- Player progress tracking.
- Leaderboard functionality.
- PostgreSQL database integration.
- RESTful backend API.
- Administrative configuration.
- Technical documentation.

---

## 7.2 Out of Scope

The following features are intentionally excluded from Version 1.0:

- Artificial intelligence scoring.
- Machine learning models.
- External fact-checking services.
- Real-time multiplayer gameplay.
- Voice communication.
- Chat systems.
- Social networking features.
- Mobile applications.
- Offline gameplay.
- Recommendation algorithms.

These features may be considered for future versions but are not part of the current implementation.

---

# 8. Project Constraints

The project follows several mandatory design constraints that guide all implementation decisions.

## 8.1 Deterministic Evaluation

Every investigation must produce identical results when evaluated using the same player actions and rule set.

---

## 8.2 Server-Authoritative Architecture

All investigation evaluation, score calculation, and report generation are performed exclusively on the backend server.

Client applications never calculate official scores.

---

## 8.3 No Artificial Intelligence

The platform does not use:

- Large Language Models (LLMs)
- Machine Learning
- Generative AI
- External scoring services

Every evaluation is performed using predefined deterministic rules.

---

## 8.4 Evidence-Based Evaluation

Scores are derived solely from recorded investigation actions and predefined evaluation rules.

No subjective or probabilistic scoring is performed.

---

## 8.5 Security by Design

Security considerations are integrated throughout the system architecture, including authentication, authorization, validation, secure communication, and backend verification.

---

## 8.6 Maintainable Architecture

The software is designed using modular components with clear separation of responsibilities to support future maintenance, scalability, and collaborative development.

---

# 9. High-Level System Architecture

Digital Detective follows a modern client-server architecture in which all business logic, security decisions, and investigation evaluation are performed on the backend. The frontend is responsible only for user interaction and presentation.

The system is divided into independent layers to improve maintainability, scalability, and security.

```text
                         USER
                           │
                           ▼
                 React (Vite Frontend)
                           │
                 HTTPS REST API (Axios)
                           │
                           ▼
                 Express.js Backend API
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
 Authentication      Investigation      Database Layer
   & Security          Rule Engine         Prisma ORM
        │                  │                  │
        └──────────────────┴──────────────────┘
                           │
                           ▼
                  PostgreSQL Database (Neon)
```

The architecture ensures that every investigation is evaluated consistently while maintaining strict separation between presentation, business logic, and data persistence.

---

# 10. Technology Strategy

The technologies used in Digital Detective were selected based on simplicity, maintainability, security, community support, and suitability for a student project.

| Layer             | Technology    | Purpose                               |
| ----------------- | ------------- | ------------------------------------- |
| Frontend          | React         | Component-based user interface        |
| Build Tool        | Vite          | Fast development and optimized builds |
| Language          | TypeScript    | Type safety and maintainability       |
| Styling           | Tailwind CSS  | Utility-first responsive design       |
| State Management  | Zustand       | Lightweight client state management   |
| Backend           | Node.js       | JavaScript runtime                    |
| Framework         | Express.js    | REST API development                  |
| Database          | PostgreSQL    | Relational data storage               |
| ORM               | Prisma        | Type-safe database access             |
| Authentication    | JWT           | Stateless authentication              |
| Password Security | bcrypt        | Secure password hashing               |
| Validation        | Zod           | Runtime request validation            |
| Security          | Helmet        | Secure HTTP headers                   |
| Security          | CORS          | Cross-origin protection               |
| Security          | Rate Limiting | Brute-force prevention                |
| Logging           | Pino          | Structured logging                    |
| Deployment        | Vercel        | Frontend hosting                      |
| Deployment        | Render        | Backend hosting                       |
| Database Hosting  | Neon          | Managed PostgreSQL                    |

---

## Technology Selection Principles

Technology selection followed the following principles:

- Stable and well-supported ecosystem.
- Strong TypeScript integration.
- Production-ready security practices.
- Clear documentation.
- Active community support.
- Free deployment options suitable for educational projects.
- Easy onboarding for beginner developers.

---

# 11. Team Structure

The project is developed by six members with clearly defined responsibilities.

| Member   | Role                              | Primary Responsibility                              |
| -------- | --------------------------------- | --------------------------------------------------- |
| Member 1 | Backend Authentication & Security | Authentication, authorization, middleware, security |
| Member 2 | Backend API & Database            | Prisma, PostgreSQL, REST APIs, persistence          |
| Member 3 | Investigation Engine              | Rule Engine, scoring, report generation             |
| Member 4 | Frontend Application              | React application, routing, API integration         |
| Member 5 | Frontend UI/UX                    | Components, responsive design, user experience      |
| Member 6 | Content & Testing                 | Investigation cases, testing, documentation         |

Each member owns a well-defined portion of the system while collaborating through shared interfaces and documented API contracts.

---

# 12. Project Deliverables

The project delivers the following software components.

## Backend

- REST API
- Authentication system
- Authorization system
- Investigation Engine
- Rule Engine
- Progress tracking
- Leaderboard
- Logging system

---

## Frontend

- Responsive web application
- Investigation interface
- Dashboard
- Authentication pages
- Reports
- Leaderboard
- Settings

---

## Database

- PostgreSQL relational database
- Prisma ORM
- Migration system
- Seed data

---

## Security

- JWT authentication
- Password hashing
- Secure middleware
- Input validation
- Rate limiting
- Security headers

---

## Documentation

- Software Requirements Specification
- Backend Architecture
- Database Design
- API Documentation
- Security Documentation
- Development Guide

---

## Testing

- Unit testing
- Integration testing
- API testing
- Manual functional testing

---

# 13. Project Risks

The following risks have been identified during project planning.

| Risk                     | Impact | Mitigation                                |
| ------------------------ | ------ | ----------------------------------------- |
| Limited development time | High   | Prioritize MVP features                   |
| Beginner team members    | Medium | Clear architecture and documentation      |
| Integration conflicts    | Medium | Early API contract definition             |
| Scope expansion          | High   | Freeze requirements before implementation |
| Security vulnerabilities | Medium | Follow secure coding practices            |
| Deployment issues        | Medium | Continuous testing during development     |

---

# 14. Success Criteria

The project will be considered successful if it satisfies the following criteria.

## Functional Success

- Users can authenticate securely.
- Investigation cases can be completed.
- Player progress is saved.
- Investigation reports are generated.
- Leaderboards function correctly.

---

## Technical Success

- Clean modular architecture.
- Secure backend implementation.
- Stable REST API.
- Reliable PostgreSQL integration.
- Deterministic rule evaluation.

---

## Educational Success

- Players improve investigation habits.
- Feedback explains reasoning quality.
- Investigation process is emphasized over final answers.

---

## Security Success

- Passwords are securely hashed.
- Protected routes require authentication.
- Unauthorized requests are rejected.
- Input validation prevents malformed requests.
- Backend remains authoritative for all scoring decisions.

---

# 15. Documentation Roadmap

The Executive Summary provides a high-level overview of the project.

The remaining documents describe the project in greater technical detail.

| Document                                 | Purpose                                    |
| ---------------------------------------- | ------------------------------------------ |
| 01 – Executive Summary                   | Project overview                           |
| 02 – Software Requirements Specification | Functional and non-functional requirements |
| 03 – Backend Architecture                | System architecture and backend design     |
| 04 – Database Design                     | Database schema and data model             |
| 05 – API & Authentication                | API specification and authentication       |
| 06 – Security & Deployment               | Security architecture and deployment       |
| 07 – Development Guide                   | Development workflow and coding standards  |

---

# 16. Glossary

| Term           | Definition                            |
| -------------- | ------------------------------------- |
| API            | Application Programming Interface     |
| Authentication | Verification of user identity         |
| Authorization  | Permission to access resources        |
| Backend        | Server-side application               |
| CORS           | Cross-Origin Resource Sharing         |
| DTO            | Data Transfer Object                  |
| JWT            | JSON Web Token                        |
| Middleware     | Request processing component          |
| ORM            | Object Relational Mapper              |
| PostgreSQL     | Relational database management system |
| Prisma         | Type-safe ORM for Node.js             |
| REST           | Representational State Transfer       |
| Rule Engine    | Deterministic evaluation component    |
| TypeScript     | Strongly typed superset of JavaScript |
| Zod            | Runtime validation library            |

---

# 17. References

The following documents provide detailed specifications for this project.

- Software Requirements Specification
- Backend Architecture
- Database Design
- API & Authentication
- Security & Deployment
- Development Guide

Additional technical references include the official documentation of:

- Node.js
- Express.js
- React
- TypeScript
- PostgreSQL
- Prisma ORM
- Tailwind CSS
- JWT
- Helmet
- Zod

---

# Conclusion

Digital Detective is designed as a secure, maintainable, and educational investigation platform that emphasizes evidence-based reasoning over answer memorization. By combining a modular architecture, deterministic backend evaluation, and modern web technologies, the project provides a practical environment for developing media literacy investigation skills.

The architecture prioritizes transparency, reproducibility, and security while remaining scalable for future enhancements. Through clear separation of responsibilities, comprehensive documentation, and standardized development practices, the project establishes a strong foundation for collaborative software development and long-term maintainability.

---

**End of Document**

**Document ID:** DD-ES-001
**Version:** 1.0.0
**Status:** Final
