
---
name: requirement-analysis
description: >
  Analyze an existing application, identify functional gaps and
  enhancement opportunities, convert approved findings into
  structured requirements, and prepare Jira EPICs, user stories,
  and tasks with human-in-the-loop approval.
---

# Requirement Analysis Skill

## 1. Objective

Perform structured requirement analysis for the existing application.

Identify improvement opportunities based on actual application
behavior and prepare implementation-ready requirements.

Follow the workflow:

Application Inspection
→ Gap Analysis
→ Enhancement Identification
→ Requirement Definition
→ Jira Story Preparation
→ Human Approval
→ Jira Creation
→ Handoff

## 2. Input Requirements

Before starting, collect or identify:

- Application source code.
- Repository structure.
- Application README and available documentation.
- Existing API specifications, if applicable.
- Existing Jira project and relevant issues.
- User's business objectives or enhancement request.

Project key: mm-learning-group-1

If important inputs are unavailable, identify them
and request clarification.

Do not assume that missing information is confirmed behavior.

## 3. Application Inspection

Inspect the existing application to understand:

- Application purpose.
- Main modules and components.
- Existing business workflows.
- Available APIs and endpoints.
- Data models and database interactions.
- Existing validations and error handling.
- Known limitations.

Document only functionality supported by repository evidence,
existing documentation, or confirmed user information.

## 4. Gap Analysis

Compare existing application behavior with expected
business outcomes and identify:

1. Missing functionality.
2. Incomplete workflows.
3. Validation gaps.
4. Error-handling gaps.
5. Security concerns.
6. Performance or reliability concerns.
7. Usability improvements.
8. Maintainability issues.

For each finding, capture:

- Gap ID.
- Existing behavior.
- Identified problem.
- Proposed improvement.
- Business impact.
- Supporting evidence.
- Confidence level.

Do not classify a potential improvement as a confirmed defect
without sufficient evidence.

## 5. Enhancement Identification

Convert relevant gaps into actionable enhancements.

For each enhancement define:

- Enhancement ID.
- Enhancement title.
- Problem statement.
- Proposed solution.
- Business value.
- Expected outcome.
- Priority: High, Medium, or Low.
- Dependencies.
- Risks.

Avoid unnecessary enhancements that do not provide
meaningful business or technical value.

## 6. Requirement Definition

Convert approved enhancement proposals into requirements.

### Functional Requirements

Describe what the application must do.

Each requirement must have:

- Unique requirement ID.
- Requirement description.
- Expected behavior.
- Preconditions, where applicable.
- Business rules.
- Acceptance criteria.

### Non-Functional Requirements

Consider applicable requirements related to:

- Security.
- Performance.
- Reliability.
- Maintainability.
- Scalability.
- Usability.

Do not invent numeric performance or security targets.
Request confirmation where targets are unknown.

## 7. Jira Issue Preparation

Prepare Jira issue proposals using the following hierarchy:

EPIC
  └── User Story
        └── Development Tasks

### EPIC

Include:
- Summary.
- Business objective.
- Description.
- Expected outcome.

### User Story

Use the format:

As a [user/persona],
I want [capability],
So that [business benefit].

Include:
- Description.
- Acceptance criteria.
- Priority.
- Requirement references.
- Dependencies.

### Development Tasks

Include:
- Task summary.
- Technical objective.
- Expected implementation outcome.
- Related user story.

Do not create technical tasks that are based on
unapproved architecture decisions.

Avoid unnecessary decomposition.

## 8. Human Approval

Before creating Jira issues:

1. Present the identified enhancements.
2. Present proposed EPICs and stories.
3. Present acceptance criteria.
4. Highlight assumptions and unresolved questions.
5. Ask for explicit human approval.

If the human requests modifications,
update the proposals and present them again.

Only proceed with Jira creation after approval.

Approval of requirements does not automatically authorize
unrelated changes or additional scope.

## 9. Jira Integration

Use the configured Jira MCP or integration tools.

Before creating issues:

- Verify the target Jira project.
- Check for existing duplicate issues.
- Validate issue types and required fields.
- Verify parent-child relationships.
- Preserve requirement traceability.

After successful creation:

- Capture Jira issue keys.
- Capture issue summaries.
- Record parent-child relationships.
- Record creation status.
- Include Jira references in the output artifact.

Never invent Jira keys or report successful creation
without confirmation from the integration.

If Jira tools are unavailable, prepare the issue payloads
and report that creation is pending.

## 10. Output Artifact

Create:

docs/requirements/requirementAnalysis_output.md

Use the following structure:

# Requirement Analysis

## 1. Application Overview

## 2. Existing Functionality

## 3. Identified Gaps

| Gap ID | Existing Behavior | Problem | Business Impact |

## 4. Proposed Enhancements

| Enhancement ID | Enhancement | Priority | Expected Outcome |

## 5. Functional Requirements

## 6. Non-Functional Requirements

## 7. Proposed Jira EPICs

## 8. Proposed User Stories

## 9. Development Tasks

## 10. Acceptance Criteria

## 11. Dependencies and Risks

## 12. Assumptions and Open Questions

## 13. Jira Creation Results

## 14. Human Approval

| Approval Item | Status | Comments |

## 15. Handoff Information

Include:
- Analysis status.
- Artifact location.
- Jira issue references.
- Outstanding questions.
- Approval status.
- Recommended next assistant: Planning Assistant.

## 11. Handoff Rules

Pass the approved requirement artifact to the
SDLC Orchestrator.

The Planning Assistant must receive:

- Approved enhancement list.
- Approved functional requirements.
- Approved acceptance criteria.
- Jira issue references.
- Known dependencies and constraints.

Do not initiate planning using unapproved requirements.

## 12. Completion Criteria

Mark the analysis as complete only when:

- Application inspection is completed.
- Gaps and enhancements are documented.
- Requirements are structured.
- Jira proposals are reviewed.
- Required approvals are obtained.
- Jira creation results are verified, or explicitly
  marked as pending.
- The output artifact is generated.

The skill must always distinguish between:
PROPOSED, APPROVED, CREATED, and COMPLETED.
