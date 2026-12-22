
---
name: planning
description: >
  Convert approved application requirements into an actionable
  implementation plan with task breakdown, dependencies,
  priorities, effort estimates, risks, validation activities,
  and a proposed Git pull request strategy.
---

# Planning Skill

## 1. Objective

Generate an implementation plan using approved requirements.

The plan must help the Design and Development Assistants
understand what needs to be delivered and in what sequence.

Follow this workflow:

Approved Requirements
→ Repository Inspection
→ Scope Definition
→ Requirement Decomposition
→ Task Breakdown
→ Dependency Analysis
→ Effort Estimation
→ Risk Assessment
→ Git Strategy
→ Human Approval
→ Handoff

## 2. Input Validation

Read the following artifact:

docs/requirements/requirementAnalysis_output.md

Validate:

- Requirement analysis is complete.
- Human approval is explicitly recorded.
- Approved enhancements are identified.
- Acceptance criteria are available.
- Jira references are recorded where applicable.

Also inspect:

- Existing repository structure.
- README and project instructions.
- Existing build and test configuration.
- Existing application modules.

If requirements are unapproved or mandatory inputs
are missing, stop and request clarification.

## 3. Scope Definition

Define:

### In Scope
Features and enhancements explicitly approved for implementation.

### Out of Scope
Features not included in the approved requirements.

### Constraints
Technical, business, environmental, and tooling constraints.

### Assumptions
Assumptions that require confirmation.

Do not introduce additional functionality without approval.

## 4. Requirement Decomposition

Break approved requirements into actionable activities.

Consider the following categories where applicable:

1. Backend development.
2. Frontend development.
3. API contract updates.
4. Database changes.
5. Validation and error handling.
6. Integration changes.
7. Unit testing.
8. API automation testing.
9. Documentation.
10. Build and deployment preparation.

Each activity must reference its originating
requirement or Jira story.

## 5. Task Breakdown

For each task, define:

- Task ID.
- Task title.
- Description.
- Related requirement ID.
- Related Jira issue.
- Expected outcome.
- Priority.
- Estimated effort.
- Dependencies.
- Completion criteria.

Use relative effort estimates:

- Small
- Medium
- Large

Explain any significant uncertainty.

Avoid artificial precision when sufficient
information is unavailable.

## 6. Dependency Analysis

Identify dependencies between implementation activities.

Examples:

- API contract approval before backend implementation.
- Database changes before dependent API functionality.
- Backend API availability before frontend integration.
- Implementation completion before full regression testing.
- Test execution before deployment approval.

Classify dependencies as:

- Mandatory.
- Optional.
- External.

Identify tasks that can run in parallel.

Do not assume parallel execution is possible
when shared dependencies exist.

## 7. Implementation Sequence

Organize work into logical milestones.

Suggested sequence:

### Milestone 1: Preparation
- Review approved requirements.
- Confirm project structure.
- Identify implementation prerequisites.

### Milestone 2: Design Readiness
- Identify design dependencies.
- Confirm API and data-model decisions.
- Resolve outstanding design questions.

### Milestone 3: Development
- Implement approved backend changes.
- Implement frontend changes where applicable.
- Implement database scripts where required.

### Milestone 4: Validation
- Execute unit tests.
- Execute API automation.
- Validate OpenAPI contract compliance.
- Resolve identified defects.

### Milestone 5: Build and Deployment Readiness
- Prepare build scripts.
- Validate deployment configuration.
- Prepare local deployment activities.

### Milestone 6: Documentation and Closure
- Update README.
- Prepare technical documentation.
- Verify deliverable traceability.

Adjust milestones according to actual project scope.

## 8. Effort and Risk Assessment

For each significant activity, identify:

- Estimated effort.
- Technical complexity.
- Dependencies.
- Potential blockers.
- Impact if delayed.

Classify risks as:

- High
- Medium
- Low

For each risk, provide:

- Risk description.
- Potential impact.
- Mitigation strategy.
- Responsible SDLC phase.

Clearly distinguish identified risks from hypothetical risks.

## 9. Git and Pull Request Strategy

Prepare a proposed Git workflow.

Include:

### Branch Strategy
Suggest a descriptive feature branch name.

Example:

feature/api-modernization

### Commit Strategy
Group changes into logical, reviewable commits.

Example:
- API contract changes.
- Backend implementation.
- Unit tests.
- API automation tests.
- Documentation updates.

### Pull Request Proposal

Prepare:

- PR title.
- PR description.
- Related Jira issues.
- Scope of changes.
- Testing requirements.
- Acceptance criteria.
- Review considerations.

The PR must be created only after human approval
and by the authorized Git integration or assistant.

Do not claim that a branch or PR exists unless verified.

## 10. Human Approval

Present the implementation plan for human review.

The review must cover:

1. Scope.
2. Task breakdown.
3. Priorities.
4. Dependencies.
5. Effort estimates.
6. Risks.
7. Implementation sequence.
8. Proposed Git strategy.

If changes are requested:

- Update the relevant sections.
- Revalidate dependencies.
- Present the revised plan.

Obtain explicit approval before handing the plan
to the Design Assistant.

## 11. Output Artifact

Create:

docs/planning/planning_output.md

Use the following structure:

# Implementation Planning

## 1. Planning Overview

## 2. Input Requirements

## 3. Scope

### In Scope
### Out of Scope
### Constraints
### Assumptions

## 4. Implementation Breakdown

| Task ID | Activity | Requirement ID | Priority | Effort |

## 5. Task Dependencies

| Task ID | Depends On | Dependency Type |

## 6. Implementation Sequence

## 7. Milestones

## 8. Effort Estimation

## 9. Risks and Mitigation

## 10. Testing and Validation Plan

## 11. Build and Deployment Activities

## 12. Proposed Git Strategy

## 13. Pull Request Proposal

## 14. Open Questions

## 15. Human Approval

| Approval Item | Status | Comments |

## 16. Handoff Information

Include:

- Planning status.
- Approved scope.
- Artifact location.
- Related Jira references.
- Outstanding dependencies.
- Approval status.
- Recommended next assistant: Design Assistant.

## 12. Handoff Rules

Pass the approved planning artifact to the SDLC Orchestrator.

The Design Assistant must receive:

- Approved requirements.
- Approved implementation scope.
- Task breakdown.
- Dependencies.
- Relevant technical constraints.
- Known risks.
- Open design questions.

Do not initiate design based on an unapproved plan.

## 13. Completion Criteria

Mark planning as complete only when:

- Approved requirements are validated.
- Implementation activities are documented.
- Dependencies are identified.
- Execution sequence is defined.
- Effort and risks are assessed.
- Testing and deployment activities are considered.
- Git strategy and PR proposal are prepared.
- Human approval is recorded.
- Output artifact is generated.

Always distinguish between:

PROPOSED
APPROVED
IN_PROGRESS
COMPLETED
BLOCKED
