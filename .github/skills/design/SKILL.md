
---
name: design
description: >
  Generate technical design artifacts from approved requirements
  and implementation plans, including HLD, LLD, architecture
  diagrams, API designs, and UI wireframes.
---

# Design Skill

## 1. Objective

Convert approved requirements and implementation plans
into implementation-ready technical design documents.

The design must provide sufficient information for the
Development Assistant to understand what to build
and how application components should interact.

Follow this workflow:

Approved Requirements
→ Approved Planning
→ Existing Architecture Inspection
→ Architecture Design
→ HLD
→ LLD
→ API Design
→ Wireframes
→ Human Review
→ Confluence Publication
→ Development Handoff

## 2. Input Validation

Read:

docs/requirements/requirementAnalysis_output.md

docs/planning/planning_output.md

Verify:

- Requirements are approved.
- Planning is approved.
- Scope is clearly defined.
- Acceptance criteria are available.
- Dependencies and constraints are documented.

Inspect the existing application before proposing
changes to its architecture.

If mandatory inputs are missing, stop and request clarification.

## 3. Existing Architecture Analysis

Inspect the existing application to understand:

- Application entry points.
- Existing modules and components.
- API controllers and routes.
- Business logic and services.
- Data access layer.
- Database structure.
- External integrations.
- Authentication and authorization.
- Configuration management.
- Existing error-handling approach.

Document the current architecture before proposing
the target architecture.

Clearly distinguish existing components from proposed components.

## 4. High-Level Design (HLD)

Define the target system architecture.

Include:

### Architecture Overview
- Application purpose.
- Target architecture.
- Architectural style.
- Major technology choices.

### Component Architecture

Identify applicable components:

- Frontend components.
- Express.js application.
- Routes and controllers.
- Validation layer.
- Business services.
- Data access layer.
- Database.
- External integrations.

### Component Responsibilities

Explain the responsibility of each component
and how components communicate.

### Data Flow

Describe the flow from incoming requests
to responses and relevant data operations.

### Security Considerations

Cover applicable concerns:

- Authentication.
- Authorization.
- Input validation.
- Secret management.
- Error handling.
- Sensitive data exposure.

### Architecture Diagram

Generate a Mermaid diagram showing the major
application components and their interactions.

Do not introduce components without a clear requirement
or technical justification.

## 5. Low-Level Design (LLD)

Define the implementation-level design.

### Module Structure

Propose a maintainable project structure.

For example:

src/
  config/
  routes/
  controllers/
  services/
  validators/
  middleware/
  repositories/
  utils/

Adjust this structure according to actual application needs.

### Module Responsibilities

For each module, describe:

- Purpose.
- Input.
- Output.
- Dependencies.
- Error-handling responsibilities.

### Request Processing

Document the expected request lifecycle:

Route
→ Validation
→ Controller
→ Service
→ Repository
→ Database

Adapt this flow where required.

### Business Logic

Document relevant business rules and processing behavior.

Do not invent rules that are not supported
by approved requirements or existing application behavior.

### Error Handling

Define:

- Expected error scenarios.
- HTTP status codes.
- Error response structure.
- Centralized error-handling approach.

### Data Model

Where applicable, document:

- Entities.
- Fields.
- Data types.
- Relationships.
- Constraints.
- Indexing considerations.

Clearly identify proposed database changes.

Do not create actual database scripts.

## 6. API Design

Where API changes are required, document:

- Endpoint.
- HTTP method.
- Path parameters.
- Query parameters.
- Request headers.
- Request body.
- Response body.
- HTTP status codes.
- Error responses.
- Authentication requirements.

Focus on API behavior and implementation requirements.

Do not introduce OpenAPI YAML contract management
or automated contract testing into the current scope.

Preserve existing API behavior unless an approved
requirement explicitly changes it.

Identify potentially breaking changes and obtain approval
before finalizing them.

## 7. Architecture Diagrams

Generate Mermaid diagrams where applicable.

Consider:

### System Context Diagram
Show the application and its external actors
or integrations.

### Component Diagram
Show internal application modules and their interactions.

### Sequence Diagram
Show the request-processing sequence for important workflows.

### Data Flow Diagram
Show how information moves through the application.

### Deployment Diagram
Show the intended local deployment architecture.

Keep diagrams readable and consistent with
the written design.

## 8. Wireframes

Generate wireframes only when the approved scope
includes frontend or UI changes.

For each impacted screen, identify:

- Screen name.
- User objective.
- Main UI elements.
- Navigation.
- User actions.
- Input fields.
- Validation messages.
- Success and failure states.

Use simple low-fidelity wireframes.

Focus on functional behavior rather than visual styling.

If no UI changes are required, explicitly document
that wireframes are not applicable.

## 9. Design Review

Before requesting approval, validate:

- All approved requirements are addressed.
- HLD and LLD are consistent.
- API designs match approved business behavior.
- Components have clear responsibilities.
- Data flow is documented.
- Security considerations are covered.
- Dependencies are identified.
- Diagrams match the written architecture.
- No unnecessary technologies are introduced.

Identify design gaps and resolve them before
submitting documents for approval.

## 10. Human Approval

Present the following for human review:

1. Architecture overview.
2. HLD.
3. LLD.
4. API design.
5. Architecture diagrams.
6. Wireframes, where applicable.
7. Design assumptions.
8. Open technical questions.

If changes are requested:

- Update the relevant design artifacts.
- Revalidate consistency.
- Submit the revised documents.

Obtain explicit approval before publishing
or handing the design to Development.

## 11. Confluence Publication

Prepare approved documents for Confluence.

Suggested page hierarchy:

AI-Driven SDLC Capstone
  └── Design
        ├── Architecture Overview
        ├── High-Level Design
        ├── Low-Level Design
        ├── API Design
        └── Wireframes

Before publication:

- Verify target Confluence space.
- Verify parent page.
- Confirm document titles.
- Obtain human approval.

After successful publication, record:

- Confluence page title.
- Page URL.
- Publication status.
- Related requirement references.

If Confluence integration is unavailable,
prepare documents locally and mark publication as pending.

## 12. Output Artifacts

Generate under:

docs/design/

architecture_output.md
highLevelDesign_output.md
lowLevelDesign_output.md
apiDesign_output.md
wireframes_output.md

Use this structure for each document:

# Document Title

## 1. Purpose

## 2. Input References

## 3. Design Overview

## 4. Detailed Design

## 5. Design Decisions

## 6. Assumptions

## 7. Risks and Dependencies

## 8. Open Questions

## 9. Human Approval

## 10. Confluence Publication Status

Do not generate empty or unnecessary documents.
Create only artifacts relevant to the approved scope.

## 13. Future Scope

Keep the following outside the current implementation:

- OpenAPI YAML contract management.
- Automated API contract validation.
- Consumer-provider contract testing.

These can be considered in a future enhancement phase.

Do not make the current application dependent
on these capabilities.

## 14. Development Handoff

After design approval, provide the SDLC Orchestrator
with:

- Approved HLD.
- Approved LLD.
- Approved API design.
- Architecture diagrams.
- Wireframes, if applicable.
- Design decisions.
- Known technical constraints.
- Outstanding questions.
- Confluence page references.

The Development Assistant must use these artifacts
as the implementation baseline.

Do not hand off unapproved design decisions.

## 15. Completion Criteria

Mark the design phase complete only when:

- Existing architecture is understood.
- HLD is prepared and approved.
- LLD is prepared and approved.
- API design is reviewed where applicable.
- Architecture diagrams are generated.
- Wireframes are generated where applicable.
- Human approval is recorded.
- Confluence publication is verified or explicitly pending.
- Development handoff information is complete.

Always distinguish between:

PROPOSED
UNDER_REVIEW
APPROVED
PUBLISHED
COMPLETED
BLOCKED