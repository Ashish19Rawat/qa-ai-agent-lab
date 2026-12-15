
---
name: implementation
description: >
  Step-by-step implementation procedure for converting approved
  SDLC tasks into working code, Jest tests, and implementation
  documentation with human approval.
---

# Implementation Skill

## Purpose

Implement approved tasks from the SDLC implementation plan
using the existing project architecture and coding standards.

## Procedure

### 1. Validate Inputs

Read:

- docs/requirements.md
- docs/architecture.md
- docs/design-review.md
- docs/impl-plan.md

Verify that required approvals are present.

Inspect the repository before making changes.

### 2. Select Task

- Select the highest-priority unblocked task.
- Verify dependent tasks are complete.
- Identify related requirements and architecture components.
- Do not implement tasks outside the approved scope.

### 3. Prepare Changes

Present:

- Implementation approach
- Files affected
- New dependencies, if any
- Configuration changes
- Potential risks

Wait for human approval before substantial changes.

### 4. Write Code

- Follow existing project conventions.
- Keep components modular.
- Separate routing, validation, and business logic.
- Handle errors consistently.
- Keep configuration outside source code.
- Avoid unnecessary abstractions and duplicated logic.

### 5. Write Jest Tests

Cover:

- Happy path
- Invalid inputs
- Missing required fields
- Empty repository or missing files, where applicable
- Error handling
- Relevant boundary conditions

Run tests and record actual results.

### 6. Review Changes

Before completing the task:

- Inspect the diff.
- Check for hardcoded values and secrets.
- Check for unnecessary changes.
- Verify implementation against approved requirements.
- Identify unresolved issues.

This is a developer self-check, not the independent Code Review phase.

### 7. Update Output

Create or update:

docs/implementation/implementation_output.md

Record implementation details, changed files, tests, results,
limitations, and remaining work.

### 8. Git Operations

Present changes before committing.

Obtain explicit approval before commit, push, or PR creation.

Never report an unconfirmed operation as successful.

## Completion Criteria

A task can be marked COMPLETED only when:

- Approved implementation is present.
- Relevant Jest tests have been executed.
- Test results are recorded.
- Implementation output is updated.
- Outstanding issues are documented.

Use these statuses:

- PROPOSED
- APPROVED
- IN_PROGRESS
- BLOCKED
- COMPLETED