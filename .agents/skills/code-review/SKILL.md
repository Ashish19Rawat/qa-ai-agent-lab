
---
name: code-review
description: >
  Reusable structured code review procedure for application,
  API, UI and test automation code. Evaluates correctness,
  security, error handling, coverage, maintainability,
  duplication and dependency safety.
---

# Code Review Skill

## Purpose

Perform evidence-based code reviews before Pull Requests.

This skill applies to:
- Backend and frontend code.
- API automation.
- UI automation (Playwright, Selenium, etc.).
- Unit and integration tests.

## Review Procedure

### 1. Understand Context
- Read relevant requirements and design documents.
- Identify changed files and their purpose.
- Understand expected behaviour.

### 2. Review Checklist

**Correctness**
- Does the code meet requirements?
- Are business rules implemented correctly?

**Security**
- Are secrets or credentials exposed?
- Is user input validated?
- Are sensitive values logged?

**Error Handling**
- Are failures handled gracefully?
- Are missing files, empty inputs and API failures covered?

**Test Coverage**
- Are happy paths and negative scenarios tested?
- Are missing-field and boundary cases covered?
- Are assertions meaningful?

**Code Clarity**
- Are names meaningful?
- Is the code readable?
- Is unnecessary commented code present?

**DRY Principle**
- Is logic duplicated?
- Can common functionality be reused?

**Dependency Safety**
- Are dependencies outdated?
- Are known vulnerabilities reported?
- Are unnecessary dependencies introduced?

### 3. Automation-Specific Checks

- Avoid fixed sleeps and unnecessary hardcoded waits.
- Use reliable locators and meaningful assertions.
- Avoid hardcoded credentials and environment URLs.
- Check test isolation and cleanup.
- Prefer reusable fixtures, helpers and page objects.
- Avoid duplicated test setup and logic.
- Validate API status, response body and business behaviour.

### 4. Report Findings

For every finding include:
- Severity: Critical / High / Medium / Low
- File and line reference
- Description
- Impact
- Recommended solution

Do not report speculative issues as confirmed defects.

### 5. Human Review

- Present findings to the developer.
- Do not automatically modify reviewed code.
- Obtain approval before refactoring or fixing findings.
- Re-review changes after fixes.

### 6. Review Result

Use one of these statuses:

- APPROVED
- APPROVED_WITH_SUGGESTIONS
- CHANGES_REQUIRED
- BLOCKED

Critical or High unresolved findings must prevent approval.

## Output

Save the review report under:

`docs/reviews/code-review_output.md`

For automation-only reviews, the same skill can be
invoked independently against the automation repository.
