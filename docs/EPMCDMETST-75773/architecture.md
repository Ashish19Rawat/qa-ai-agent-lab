# Architecture — API Modernization (PROPOSED)

**Status:** APPROVED FOR DESIGN REVIEW — OPEN QUESTIONS REMAIN  
**Source requirement:** [EPMCDMETST-75773 — Migrate API from Spring to node](https://jiraeu.epam.com/browse/EPMCDMETST-75773)  
**Requirements input:** [`requirementAnalysis_output.md`](./requirementAnalysis_output.md)  
**Approval:** User approved this draft for Design Review on 2026-12-08.

> This draft is approved for Design Review, not as a final implementation baseline. The user confirmed API modernization as the scope for this ticket and approved the Jira-derived requirements baseline on 2026-12-08. Repository-level agent and instruction files still describe other project contexts and should be aligned separately. Individual architecture decisions below remain proposals until the design review is complete.

## 1. Overview

The Jira story requests an initial Node.js/Express API architecture while preserving the existing API's functionality and business behavior. This document proposes a small, modular service boundary with explicit request handling, validation, business logic, and centralized error handling.

The repository does not contain the legacy application, an approved production API contract, or tests. The root `openapi.yaml` is a demo placeholder created after this architecture draft and does not establish legacy behavior. Consequently, this document does not define production endpoint behavior, data persistence, authentication, or deployment topology.

## 2. Business Problem

The existing API is described as a Java/Spring implementation that is to be migrated to Node.js/Express. The business objective is to modernize the API without changing established behavior. The specific consumers, endpoints, workflows, rules, and integrations are not available in the source materials inspected.

## 3. Architecture Goals

- Provide the initial Node.js/Express API structure requested by the Jira story.
- Separate HTTP concerns from business behavior to support incremental migration.
- Centralize request validation and error handling.
- Preserve existing behavior once the legacy contract and rules are available.
- Keep environment-specific configuration outside application source.
- Avoid introducing infrastructure or integrations that are not justified by confirmed requirements.

## 4. Requirements Traceability

| Requirement | Architectural response | Status / constraint |
|---|---|---|
| FR-01: Initialize Node.js with Express.js. | Express application entry point and HTTP server boundary. | Express is in the Jira story. Node.js version needs confirmation. |
| FR-02: Establish initial project structure and configuration. | Modular internal boundaries and a configuration boundary. | Module details remain proposed. |
| FR-03: Configure routing and request/response handling. | HTTP router and request handler boundary. | Endpoints and schemas are unknown. |
| FR-04: Provide centralized error handling. | One centralized error-handling boundary for HTTP requests. | Error schema and status-code mapping need approval. |
| FR-05: Implement request validation. | Validate requests at the HTTP boundary against confirmed rules. | Rules and validation responses are unknown. |
| FR-06: Support environment-based settings. | Load and validate environment-specific configuration at startup. | Required settings and environments are unknown. |
| FR-07: Keep API responses consistent. | Apply a contract-driven response policy after an approved contract is obtained. | The root `openapi.yaml` is demo-only; no approved production contract is available. |
| FR-08: Preserve existing functionality and business behavior. | Characterize legacy behavior and use parity tests before migrating each behavior. | Legacy source, fixtures, and tests are unavailable. |
| NFR-01/02: Scalability and maintainability. | Prefer modular boundaries without adding distributed components prematurely. | No measurable targets or expected load are defined. |

## 5. Proposed Technology Stack

| Technology | Recommendation | Rationale and alternatives | Approval |
|---|---|---|---|
| Node.js | Node.js 22 as a provisional target. | The Jira story specifies Node.js; project-level modernization guidance specifies Node.js 22. Confirm this applies to this Jira project because repository and project identities conflict. | Required |
| Express.js | Use Express.js for the HTTP API. | Explicitly required by the Jira story. A different framework would change the stated scope. | Required |
| OpenAPI YAML | Maintain an approved API contract as required by project API standards; do not add new contract-management tooling to this Jira scope. | The user excluded OpenAPI contract management and automated contract validation from this ticket. The project still requires API contract validation, so the contract source and applicable QA approach need a project-level decision. | Scope/policy alignment required |
| Jest and Playwright with TypeScript | Use Jest for unit-level behavior and Playwright for API-level checks, consistent with project standards. | No existing test suite or endpoint baseline is present. Confirm in-scope test coverage once source and API contracts are available. | Required |

No database, message broker, cloud provider, identity provider, or deployment platform is selected. The requirements do not identify one.

**Alternative considered:** A microservices or event-driven design is not proposed. The ticket only requires an initial API architecture, and no scale, domain-boundary, or asynchronous-processing requirement justifies that additional complexity.

## 6. System Context

The known system boundary is an API exposed to unspecified clients. Existing data stores and external systems are unknown and intentionally shown as unresolved.

```mermaid
flowchart LR
    Client["API client(s) — not identified"]
    API["Node.js / Express API — proposed"]
    LegacyDeps["Existing data stores or integrations — TBD"]

    Client -->|"HTTP request / response contract TBD"| API
    API -.->|"Only if required by legacy behavior"| LegacyDeps
```

## 7. High-Level Architecture

Propose one deployable API service with modular internal components. This is a starting point for approval, not a final deployment or code-structure decision.

```mermaid
flowchart TB
    Client["API client(s)"]
    Router["Express router"]
    Validation["Request validation"]
    Handler["HTTP handler / controller"]
    Service["Business service"]
    Adapter["Integration / persistence adapter — if needed"]
    ErrorHandler["Central error handler"]
    Config["Environment configuration"]

    Client --> Router
    Router --> Validation
    Validation --> Handler
    Handler --> Service
    Service -.-> Adapter
    Router -. "request or application error" .-> ErrorHandler
    Validation -. "validation error" .-> ErrorHandler
    Handler -. "handler error" .-> ErrorHandler
    Service -. "business or dependency error" .-> ErrorHandler
    Config -.-> Router
    Config -.-> Service
    Config -.-> Adapter
    ErrorHandler --> Client
```

## 8. Component Responsibilities

| Component | Responsibility | Known behavior / unresolved detail |
|---|---|---|
| Express application and router | Accept HTTP requests and route them to the relevant handler. | Route list, methods, and URL patterns are not specified. |
| Request validation | Validate incoming data before business processing. | Rules, schemas, and legacy compatibility behavior are not available. |
| HTTP handlers/controllers | Translate HTTP inputs to application operations and return contract-compliant responses. | Request and response formats are not available. |
| Business services | Host migrated business rules independently of HTTP transport. | Actual rules and domain boundaries must be derived from the legacy implementation. |
| Integration/persistence adapters | Isolate calls to existing data stores or external services if the legacy application uses them. | No systems or persistence technologies are confirmed; add only after inspection. |
| Central error handler | Convert recognized failures to safe HTTP error responses. | Error categories, status codes, and response schema need approval. |
| Configuration boundary | Read and validate environment-specific settings at startup. | Required variables, secret source, and environment list are unknown. |

## 9. Data Flow

1. A client sends an HTTP request to an API route.
2. The route applies request validation using confirmed legacy or approved rules.
3. The handler invokes the relevant business operation.
4. The business operation uses an adapter only if required by the existing behavior.
5. The handler returns a response matching the approved API contract.
6. Recognized failures pass through centralized error handling and use the approved error contract.

The exact data transformations, state changes, and dependency calls cannot be specified until the legacy API is available.

## 10. Integration Design

- No client applications, databases, or third-party integrations are identified by the ticket or repository.
- Preserve required legacy integrations only after they are inventoried and verified.
- Isolate confirmed integrations behind adapters so transport and business logic do not depend directly on vendor-specific clients.
- Do not add retries, queues, webhooks, or scheduled jobs until their need and safe retry semantics are confirmed.

## 11. Authentication and Security

- The user reports that the existing authentication model is documented, but its source is not available in this workspace; do not assume the API is public or select a replacement.
- Review the existing identity provider, authorization rules, and service-to-service trust requirements before implementation.
- Keep credentials and environment-specific secrets outside source control and application code.
- Validate all external request inputs against approved rules.
- Return safe error responses that do not expose stack traces, credentials, or internal implementation details.
- Do not log secrets or sensitive request data. Logging and retention policy require confirmation.

## 12. Error Handling and Reliability

- Route expected validation, business, and dependency failures through centralized error handling.
- Map failures to HTTP status codes and response bodies only after the current contract and compatibility policy are known.
- Do not expose stack traces to API consumers.
- Do not add automatic retries until the dependency inventory, idempotency behavior, and retryable failure classes are established.
- Availability, timeout, retry, and recovery targets are not specified.

## 13. Logging and Monitoring

No logging, monitoring, tracing, or alerting requirements are present in the ticket. A structured logging approach is a proposal for operational consistency, subject to approval of:

- Required log events and correlation identifiers.
- Sensitive-data redaction rules.
- Log retention and access controls.
- Monitoring, metrics, and alerting ownership.

No telemetry vendor or platform is selected.

## 14. Deployment Overview

The ticket does not specify hosting, containerization, network topology, release strategy, or deployment environments. The initial candidate is one Node.js API service configured per environment, but its hosting and packaging remain undecided.

Confirm runtime support, deployment platform, environment list, secret injection mechanism, and operational ownership before design approval.

## 15. Testing Strategy

- **Legacy characterization:** Inspect existing tests and add representative behavior checks before migration where feasible.
- **Unit tests:** Use Jest for migrated business rules, validation, and error mapping, consistent with project standards.
- **API tests:** Use Playwright with TypeScript for endpoint behavior, status codes, headers, and response bodies once routes and examples are known.
- **Contract validation:** Project API standards require response validation against an approved OpenAPI contract. Per the user's scope decision, this ticket does not add contract-management tooling or automated contract tests; the contract source and applicable QA approach must be confirmed separately.
- **Parity validation:** Compare migrated behavior with the legacy API using approved examples or fixtures; exact fixtures and tolerances are not yet defined.
- **Boundary scenarios:** Derive positive, negative, and boundary tests from confirmed endpoint and validation requirements.

No tests can be specified for concrete endpoints until the legacy source or contract is supplied.

## 16. Assumptions and Constraints

### Assumptions

- The Jira description is the source for the high-level API modernization objective.
- Express.js is required because it is explicitly named in the Jira story.
- Node.js 22 is a provisional target based on project-level modernization guidance, not a version explicitly stated in the Jira story.
- Existing behavior must be preserved unless an approved requirement explicitly changes it.

### Constraints

- The inspected repository contains no legacy application source, API specification, or tests.
- No implementation, deployment, or Jira changes are included in this architecture task.
- The architecture remains proposed until the requirements and project scope are reconciled and approved.

## 17. Risks and Open Questions

### Risks

- Without the legacy source and behavior baseline, the design may omit important workflows or integrations.
- An unspecified API contract can result in breaking changes for existing consumers.
- The project-context mismatch may mean this Jira story does not belong to this repository.
- Qualitative requirements may not provide objective acceptance or verification.
- Authentication, deployment, and operational needs may require material architecture changes once clarified.

### Open Questions

1. Where is the legacy implementation located if it is not present in this repository?
2. Should repository-level agent and instruction files that mention Automated Documentation Sync or `mm-learning-group-1` be aligned to this ticket's API modernization scope?
3. How should the ticket-specific decision to exclude OpenAPI management and automated contract validation be reconciled with the project API contract standards?
4. Where are the legacy Java/Spring source, existing tests, endpoint inventory, and API contract?
5. Which clients and endpoints must remain compatible?
6. Where is the existing authentication documentation, and does that model apply to the target API?
7. What data stores and integrations exist today?
8. Is Node.js 22 confirmed for this work?
9. What response and error formats, validation rules, and business behavior must be preserved?
10. Which deployment environments, security controls, and operational targets apply?
11. Which load, availability, and performance criteria define “scalable”?

## 18. Architecture Decisions

No detailed architecture decisions are approved as final. The following candidate decisions were approved for submission to Design Review and still require review:

| Decision ID | Proposed decision | Rationale | Alternatives / consequences | Status |
|---|---|---|---|---|
| ADR-01 | Use Express.js for the API. | Explicit Jira requirement. | Replacing Express would change ticket scope. | PROPOSED |
| ADR-02 | Target Node.js 22. | Matches project-level modernization guidance. Jira does not state a version, and project identity is unresolved. | Confirm another supported version if required by the actual target environment. | PROPOSED |
| ADR-03 | Start with one deployable service and modular internal boundaries. | Fits the stated initial API architecture without introducing distributed-system complexity unsupported by current evidence. | Revisit if confirmed scale or domain requirements justify another topology. | PROPOSED |
| ADR-04 | Define API compatibility from an approved contract and legacy behavior baseline. | Required to make response consistency and behavior preservation verifiable. | No contract or baseline is available yet. | PROPOSED |
| ADR-05 | Defer persistence, authentication, integration, and deployment technology choices. | The requirements do not identify these systems or constraints. | Make decisions only after source inspection and stakeholder clarification. | PROPOSED |

### Approval and Handoff

- **Architecture status:** APPROVED FOR DESIGN REVIEW; open questions remain.
- **Human approval:** User approved this draft for Design Review on 2026-12-08. No individual decision above is final.
- **Implementation:** Not started; this document does not authorize implementation.
- **Next step:** Hand this approved draft to the Design Review Agent. Resolve the requirements approval and project-scope conflicts before establishing a final architecture baseline.
