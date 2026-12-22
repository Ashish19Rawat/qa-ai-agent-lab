
# Project Instructions — Automated Documentation Sync

## 1. Project Context

This repository is for the GitHub Copilot Capstone Project.

**Use case:** Automated Documentation Sync.

The objective is to build a solution that automates documentation synchronization through a software delivery lifecycle driven by GitHub Copilot.

The development process must demonstrate the effective use of:
- GitHub Copilot Chat and Agent Mode
- Custom agents
- Prompt files
- Repository instructions
- Skills
- Hooks, where useful and supported

Do not introduce external AI platforms or tools such as CodeMie or Claude Code unless explicitly requested.

## 2. General Working Principles

- Inspect the existing repository before proposing structural or code changes.
- Read the relevant approved requirements and design documents before starting work.
- Do not assume functionality that is not documented.
- Ask the user for clarification when requirements are ambiguous, incomplete, or contradictory.
- Clearly distinguish confirmed facts, assumptions, recommendations, and open questions.
- Prefer simple, maintainable solutions over unnecessary abstraction.
- Preserve existing functionality unless a change is explicitly approved.
- Use clear naming conventions and modular design.
- Keep generated documentation accurate and consistent with the implementation.
- Do not claim that a task, test, commit, or PR is complete unless it has actually been completed and verified.

## 3. Source of Truth and Document Handoffs

Use these documents as the main SDLC artifacts:

| Document | Purpose |
|---|---|
| `requirements.md` | Approved functional and non-functional requirements |
| `architecture.md` | Approved high-level architecture and technical decisions |
| `design-review.md` | Architecture review findings and agreed decisions |
| `impl-plan.md` | Approved implementation plan and task dependencies |

Rules:
- Each SDLC phase must read the relevant outputs from previous phases.
- Do not treat a proposed document as approved.
- If an upstream document is missing, incomplete, or not approved, stop and ask for clarification.
- When an approved decision changes, identify all affected documents and implementation areas.
- Keep documentation synchronized with the actual implementation.
- Record unresolved questions and limitations instead of inventing answers.

## 4. Requirements Rules

- Requirements must be based on the provided user story or approved source material.
- Sources may include Jira, Confluence, Word documents, or user-provided text.
- Ask clarification questions before finalizing unclear requirements.
- Capture functional requirements, non-functional requirements, assumptions, dependencies, constraints, and acceptance criteria.
- Mark uncertain or unavailable information as `Not Found` or `Needs Clarification`.
- Do not silently convert assumptions into confirmed requirements.

## 5. Architecture and Design Rules

- Base architecture recommendations on approved `requirements.md`.
- Inspect the repository and existing technology before recommending changes.
- Explain component responsibilities, interactions, data flow, and technology choices.
- Prefer architecture that is appropriate to the actual problem and existing project.
- Do not introduce technologies without explaining why they are needed.
- Do not start production implementation before architecture and design review approval.
- Update architecture documents when agreed review findings require changes.

## 6. Implementation Planning Rules

- Generate tasks from the approved architecture and design review.
- Order tasks by dependency.
- Identify prerequisites, blocked tasks, risks, and expected outputs.
- Do not include unrelated enhancements.
- Do not begin implementation until the plan is approved.

## 7. Human-in-the-Loop (HITL)

Explicit human approval is required before:
- Finalizing requirements.
- Approving architecture and design decisions.
- Approving the implementation plan.
- Making significant implementation changes.
- Committing or pushing changes.
- Creating, updating, or merging a Pull Request.

Never bypass an approval checkpoint.

For every approval request:
1. Summarize the proposed change.
2. Explain important assumptions and risks.
3. Identify the affected files or artifacts.
4. Wait for explicit user approval.

Review suggestions and refactoring proposals must not be applied automatically when they materially change behavior or scope.

## 8. Security and Quality

- Never expose secrets, credentials, tokens, or sensitive configuration.
- Never hardcode secrets or environment-specific credentials.
- Validate external input.
- Handle missing files, unavailable sources, empty repositories, and API failures gracefully.
- Use clear and consistent error handling.
- Prefer deterministic and maintainable tests.
- Avoid fixed sleeps in automated tests.
- Do not suppress errors merely to make a workflow appear successful.
- Flag vulnerable or outdated dependencies when reliable evidence is available.

## 9. Documentation Standards

- Write all project documentation in clear English.
- Use Markdown for SDLC artifacts unless another format is required.
- Keep headings, terminology, and naming consistent.
- Include relevant references to source requirements and implementation files.
- Distinguish proposed, approved, implemented, and verified content.
- Do not claim that documentation is synchronized until it has been checked against the relevant source.

## 10. Documentation and Output Management

- Store ticket-related SDLC documentation under `docs/{jiraTicketKey}/`, using the full Jira key (project key and issue number) as the directory name.
- Name each agent-generated artifact after the producing agent, using the pattern `docs/{jiraTicketKey}/{agentName}.md`.
- For example, use `docs/EPMCDMETST-75773/requirementAnalysis_output.md` for requirement analysis and `docs/EPMCDMETST-75773/architecture.md` for architecture.
- Do not create SDLC output files in the repository root.
- Use the existing documentation files whenever possible.
- Update existing files instead of creating duplicate documents.
- Maintain clear and consistent Markdown formatting.
- Keep generated documents aligned with approved requirements and decisions.
- Do not overwrite approved decisions without human approval.
- Include references to relevant source files where applicable.

## 11. Completion Reporting

At the end of each phase, report:
- Work completed.
- Files created or modified.
- Decisions made.
- Tests or validations performed, if applicable.
- Open questions and known limitations.
- Approval or handoff status.

Use these statuses where appropriate:

- `PROPOSED`
- `NEEDS_CLARIFICATION`
- `UNDER_REVIEW`
- `APPROVED`
- `IN_PROGRESS`
- `BLOCKED`
- `COMPLETED`
- `VERIFIED`