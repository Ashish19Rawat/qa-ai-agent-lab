# Implementation Plan — API Modernization

**Jira issue:** [EPMCDMETST-75773 — Migrate API from Spring to node](https://jiraeu.epam.com/browse/EPMCDMETST-75773)  
**Plan status:** APPROVED — PLAN DOCUMENT ONLY  
**Approval:** User approved this plan document on 2026-12-08. This does not authorize implementation.  
**Implementation status:** NOT STARTED

## 1. Overview

This plan sequences the migration of the existing API from Java/Spring to Node.js/Express while preserving confirmed API behavior. It is based on the approved Jira-derived requirements baseline and the architecture draft submitted for Design Review.

The user accepted the remaining design-review findings as prerequisite actions for this plan. Those findings remain open; the plan treats them as gates and does not claim that they are resolved. No implementation, Jira task creation, or deployment is authorized.

## 2. Scope

### In scope

- Establish a Node.js/Express application foundation.
- Implement environment-based configuration, request validation, and centralized error handling.
- Migrate only business behavior, endpoints, and integrations confirmed from the legacy implementation.
- Add unit and API integration tests for confirmed behavior.
- Document development setup and confirmed API usage.

### Out of scope or gated

- Automated Documentation Sync features; this plan is for API modernization.
- Treating the demo `GET /api/v1/demo` in the root `openapi.yaml` as a production endpoint.
- Adding OpenAPI contract-management tooling or automated contract tests to this Jira scope without further approval.
- Selecting an unconfirmed database, integration, authentication provider, deployment platform, or scaling technology.
- Jira task creation, commits, pull requests, and deployment.

The project API standard still requires an API contract and response validation. Prerequisite task PLN-03 must determine how that standard is satisfied without expanding the user-approved ticket scope.

## 3. Implementation Approach

1. Complete prerequisite discovery and policy gates before code work.
2. Establish the Node.js/Express foundation and environment configuration.
3. Implement centralized errors and validation against confirmed legacy behavior.
4. Migrate business services and only the integrations confirmed by source inspection.
5. Add unit and API-level tests that demonstrate compatibility.
6. Document how to configure, run, test, and document the confirmed API.

**Priority mapping:** `P0` = High/blocking prerequisite; `P1` = High/core; `P2` = Medium/supporting; `P3` = Low/optional.  
**Effort:** Small, Medium, and Large are relative estimates only; exact duration is not estimated because source scope is unknown.

## 4. Task Breakdown

| Task ID | Task | Related requirement/component | Dependencies | Priority | Effort | Status | Expected output |
|---|---|---|---|---|---|---|---|
| PLN-01 | Obtain the legacy Java/Spring source and establish an endpoint and behavior baseline. | FR-03, FR-05, FR-07, FR-08; compatibility baseline | External: legacy source/API documentation access | High (P0) | Large | BLOCKED | Verified endpoint inventory, behavior notes, representative request/response/error examples, validation and business rules, and confirmed integration list |
| PLN-02 | Retrieve and confirm the existing authentication/authorization model. | NFR-03; security boundary | External: existing authentication documentation/access | High (P0) | Medium | BLOCKED | Documented identity, authorization, service access, and secret-handling requirements; confirmation of target compatibility |
| PLN-03 | Resolve API-contract and QA scope against the project API standard. | FR-07; contract and QA boundary; DR-03 | Project/API owner decision | High (P0) | Medium | BLOCKED | Written decision naming the approved contract source and QA response-validation approach, without adding unapproved contract tooling or automation |
| PLN-04 | Bootstrap the Node.js/Express application and agreed module structure. | FR-01, FR-02; Express application/router | PLN-01, PLN-02, PLN-03 | High (P1) | Medium | BLOCKED | Runnable application, agreed structure, documented start/test scripts, and justified dependencies |
| PLN-05 | Add environment-based configuration and startup validation. | FR-06; configuration boundary | PLN-02, PLN-04 | High (P1) | Medium | BLOCKED | Required settings loaded and validated at startup; secrets excluded from source; clear failure for invalid configuration |
| PLN-06 | Implement centralized error handling using the approved error behavior. | FR-04, FR-07; central error handler | PLN-01, PLN-03, PLN-04 | High (P1) | Medium | BLOCKED | Confirmed errors mapped to approved status/body behavior; no stack traces exposed; focused tests pass |
| PLN-07 | Implement request validation for confirmed routes. | FR-05, FR-08; validation boundary | PLN-01, PLN-03, PLN-04 | High (P1) | Medium | BLOCKED | Positive, negative, and boundary inputs follow confirmed rules and compatible error responses |
| PLN-08 | Migrate confirmed business rules into the service layer. | FR-08; business services | PLN-01, PLN-04 | High (P1) | Large | BLOCKED | Migrated behavior traceable to the baseline, with representative parity checks or documented approved differences |
| PLN-09 | Implement routes/handlers and only the adapters required by the baseline. | FR-03, FR-07; router, handlers, conditional adapters | PLN-05, PLN-06, PLN-07, PLN-08 | High (P1) | Large | BLOCKED | Confirmed endpoints invoke the intended services/adapters and return approved status, headers, and body behavior |
| PLN-10 | Add Jest unit tests for services, validation, configuration, and error mapping. | Approved FRs; unit-test strategy | PLN-05, PLN-06, PLN-07, PLN-08 | High (P1) | Medium | BLOCKED | Deterministic unit tests cover key positive, negative, and boundary behavior and pass using the documented command |
| PLN-11 | Add Playwright API integration tests for migrated endpoints. | FR-03–FR-08; API-test strategy | PLN-03, PLN-09 | High (P1) | Large | BLOCKED | Tests verify status codes, headers, response bodies, errors, and business behavior against the accepted baseline; no fixed sleeps |
| PLN-12 | Write the developer README and API documentation guidance. | FR-01–FR-07; documentation | PLN-04, PLN-09, PLN-03 | Medium (P2) | Medium | BLOCKED | README explains prerequisites, configuration, local run/test commands, confirmed endpoints, and how to update approved API documentation; demo behavior is clearly identified as non-production |

### Task acceptance criteria

**PLN-01 — Legacy baseline**

- The legacy source and relevant API documentation are accessible to the project team.
- Every in-scope endpoint is recorded with its method, request/response behavior, validation, errors, business rules, and known dependencies.
- Unavailable or disputed behavior is explicitly listed and accepted by the API owner; it is not guessed.

**PLN-02 — Authentication model**

- The existing authentication documentation is located and reviewed.
- Authentication, authorization, service identities, and secret-handling expectations for the target are explicitly recorded.
- The API owner confirms whether the existing model must be preserved or approved for change.

**PLN-03 — API contract and QA policy**

- The user’s exclusion of new OpenAPI management/automation is recorded for this ticket.
- The project-level API contract and response-validation standard has an agreed, compatible source and QA approach.
- The decision is documented before endpoint implementation or contract-dependent QA begins.

**PLN-04 — Application foundation**

- The app starts locally under the confirmed Node.js runtime and Express.js.
- Structure and scripts are documented and support the agreed components.
- No production endpoint is represented by the demo placeholder unless separately confirmed.

**PLN-05 — Configuration**

- Required environment values are listed and validated.
- Secrets are not hardcoded, logged, or committed.
- Missing or invalid required configuration produces an explicit startup failure.

**PLN-06 — Error handling**

- Confirmed validation, business, and unexpected errors follow the approved response/status behavior.
- Internal stack traces and sensitive implementation details are not exposed to consumers.
- Unit tests cover the agreed error classes.

**PLN-07 — Request validation**

- Validation rules are traceable to the approved legacy baseline or an approved change.
- Positive, negative, and boundary cases have deterministic tests.
- Validation failures follow the agreed API response behavior.

**PLN-08 — Business behavior**

- Each migrated rule is linked to a confirmed baseline behavior.
- Parity tests cover representative outcomes and edge cases.
- Any intentional behavior difference is approved and documented before release.

**PLN-09 — Routes and adapters**

- Only confirmed endpoints and dependencies are implemented.
- Route/handler/service boundaries match the approved architecture.
- Requests and responses conform to the accepted behavior baseline.

**PLN-10 — Unit testing**

- Tests cover business services, validators, configuration, and error mapping.
- Tests are isolated and deterministic, and the documented command passes.

**PLN-11 — API integration testing**

- Tests exercise each confirmed in-scope endpoint and relevant error/boundary scenarios.
- Status codes, headers, response bodies, and business outcomes are asserted.
- Contract automation is not introduced unless PLN-03 explicitly approves it.

**PLN-12 — Developer documentation**

- A developer can follow the README to install prerequisites, configure the app, run it locally, and execute tests.
- Only implemented and confirmed endpoints are presented as actual API behavior.
- The location and process for maintaining approved API documentation are stated.

## 5. Dependency Order

```text
PLN-01 ─┐
PLN-02 ─┼─> PLN-04 ─> PLN-05 ─┐
PLN-03 ─┘             PLN-06 ─┤
                       PLN-07 ─┼─> PLN-09 ─> PLN-11
                       PLN-08 ─┘      └──────> PLN-12
                 PLN-05–PLN-08 ─> PLN-10
```

PLN-01, PLN-02, and PLN-03 are independent prerequisites and may be pursued in parallel. Core implementation tasks remain blocked until all three gates are completed.

## 6. Blocked Tasks

| Task(s) | Blocking task/input | Reason | Unblock condition |
|---|---|---|---|
| PLN-01 | Legacy repository and API documentation access | The stated `src/API` and `src/APIDocs` paths are absent; no source behavior can be inferred. | Provide the accessible legacy source/API docs and approve the endpoint/behavior baseline. |
| PLN-02 | Existing authentication documentation | User reports an existing model, but its source is unavailable in this workspace. | Provide and review the documentation; confirm target requirements. |
| PLN-03 | Project/API owner decision | Ticket scope excludes new OpenAPI tooling/automation while project standards require contract validation. | Record the approved contract source and compatible QA approach. |
| PLN-04–PLN-12 | PLN-01, PLN-02, and PLN-03 | Implementation depends on verified behavior, security requirements, and agreed API/QA boundaries. | All prerequisite gates are completed and accepted. |

No task is currently unblocked for implementation.

## 7. Parallel Work Opportunities

- PLN-01 (legacy behavior), PLN-02 (authentication evidence), and PLN-03 (contract/QA policy) can proceed independently.
- After PLN-04 and the prerequisite decisions, PLN-05, PLN-06, and PLN-07 can proceed in parallel where their interfaces and response behavior have been agreed.
- PLN-08 can proceed alongside middleware work after the behavior baseline and service boundary are clear.
- PLN-10 unit tests can be developed with the corresponding service, validator, and error-handling tasks; PLN-11 needs the confirmed routes from PLN-09.
- PLN-12 can begin its outline earlier, but its run commands and endpoint documentation cannot be finalized until the app and routes exist.

## 8. Milestones

| Milestone | Objective | Tasks | Completion criteria |
|---|---|---|---|
| M0 — Resolve prerequisites | Establish confirmed behavior, security, and API contract/QA boundaries. | PLN-01–PLN-03 | Baseline and decisions are accessible, reviewed, and accepted; unresolved items are explicitly gated. |
| M1 — Establish foundations | Create the runnable Express foundation and shared request/configuration behavior. | PLN-04–PLN-07 | App starts with validated configuration, centralized errors, and confirmed validation rules. |
| M2 — Migrate API behavior | Migrate approved business behavior and expose confirmed routes. | PLN-08–PLN-09 | In-scope routes and services match the approved behavior baseline; only confirmed adapters exist. |
| M3 — Verify and document | Validate behavior and provide developer instructions. | PLN-10–PLN-12 | Unit/API tests pass and README matches the implemented application. |

## 9. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Legacy source and APIDocs are unavailable. | Endpoints, behavior, and effort cannot be estimated reliably. | Keep PLN-01 as a blocking gate; do not invent routes or business rules. |
| Existing authentication documentation is unavailable. | Access controls could be omitted or changed incorrectly. | Keep PLN-02 as a blocking gate; implement no auth changes until the model is confirmed. |
| Project API contract standards conflict with ticket scope. | Contract and QA work may be omitted or expand the approved ticket. | Complete PLN-03 and record the boundary before endpoint work. |
| Open requirements have no precise behavior or NFR targets. | Acceptance and effort may change as evidence arrives. | Preserve open questions, refine task acceptance after PLN-01–03, and re-review material scope changes. |
| Node.js 22 support is not confirmed against a real deployment environment. | Runtime incompatibility or rework. | Verify runtime constraints before PLN-04 is finalized. |
| Data stores, integrations, and hosting are unknown. | Adapters, reliability, and deployment work may be omitted or overbuilt. | Add only evidence-supported tasks after source and environment discovery. |

## 10. Testing and Verification Plan

- **Unit:** Jest tests for confirmed business rules, validation, configuration, and error mapping (PLN-10).
- **API integration:** Playwright with TypeScript tests for confirmed endpoints, headers, status codes, response bodies, errors, and boundary cases (PLN-11).
- **Behavior parity:** Compare migrated outcomes with approved legacy examples or tests from PLN-01.
- **Contract/response validation:** Follow the result of PLN-03; do not add automated contract tooling under this plan without explicit scope approval.
- **Completion evidence:** Test commands, results, and any accepted behavior differences are recorded with the implementation documentation.

## 11. Documentation Updates

- Create/update the developer README after the application structure and run commands are known (PLN-12).
- Maintain the approved API documentation source and QA procedure according to PLN-03.
- Keep demo-only `openapi.yaml` clearly distinguished from any approved production contract.
- Store this plan and related ticket artifacts under `docs/EPMCDMETST-75773/`.

## 12. Out-of-Scope Items

- Automated Documentation Sync workflows.
- Implementing the demo `/api/v1/demo` endpoint as a real business endpoint.
- New OpenAPI contract-management tooling or automated contract tests without a scope decision.
- Unconfirmed databases, queues, external services, frontend/UI work, or deployment infrastructure.
- Jira task creation, commits, pull requests, and production deployment.

## 13. Approval Status

| Item | Status | Notes |
|---|---|---|
| Requirements baseline | APPROVED WITH OPEN QUESTIONS | User approved the Jira-derived baseline; questions remain in `requirementAnalysis_output.md`. |
| Architecture for planning | User-approved for this planning exercise | Source architecture remains a proposal approved for Design Review; no architecture content was changed by this plan. |
| Design-review actions | ACCEPTED AS PREREQUISITES | DR-03, DR-04, and DR-05 remain open and are represented by PLN-01–PLN-03. They are not marked resolved. |
| Implementation plan document | APPROVED | User approval authorizes this plan document only. |
| Implementation | NOT AUTHORIZED / NOT STARTED | Do not begin implementation until prerequisites are met and separately authorized. |

**Planning completion report:** 12 tasks; 3 P0 prerequisite gates, 8 P1 core tasks, and 1 P2 documentation task. Implementation tasks are blocked by PLN-01–PLN-03. Proposed milestones: M0–M3. No Jira tasks or code were created.
