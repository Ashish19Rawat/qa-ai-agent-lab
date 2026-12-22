# Requirement Analysis

**Status:** APPROVED WITH OPEN QUESTIONS
**Source issue:** [EPMCDMETST-79583 - Add currency-based price display filter for accommodation search results (USD/EUR/GBP)](https://jiraeu.epam.com/browse/EPMCDMETST-79583)
**Analysis date:** 2026-12-23
**Human approval:** APPROVED
**Approval date:** 2026-12-23
**Jira issue creation:** NOT PERFORMED

## 1. Application Overview

The source Jira Story requests an advanced currency filter for accommodation search results. The filter must allow users to display accommodation prices in:

- USD 840 - United States dollar
- EUR 978 - Euro
- GBP 826 - Pound sterling

The selected currency must be displayed with the accommodation price. Switching currencies must update the prices on the search results page.

This analysis does not confirm that an accommodation search application exists in the current repository. The repository currently contains a demo-only Express API for an unrelated `/api/v1/demo` endpoint.

## 2. Existing Repository Evidence

| Evidence | Confirmed state |
|---|---|
| [src/API/routes/demo.ts](../../src/API/routes/demo.ts) | Defines only `GET /api/v1/demo`. |
| [src/API/app.ts](../../src/API/app.ts) | Mounts only the demo router. |
| [src/API/__tests__/demo.test.ts](../../src/API/__tests__/demo.test.ts) | Tests the demo route and an undefined route. |
| [openapi.yaml](../../openapi.yaml) | Documents the demo route only and explicitly identifies itself as a demonstration contract, not production behavior. |
| [package.json](../../package.json) | Node.js, Express, TypeScript, Jest, and Playwright are available in the project configuration. |

No repository evidence was found for:

- Accommodation search functionality.
- Accommodation result data.
- Currency selection UI.
- Currency conversion or exchange-rate logic.
- A currency data model or currency metadata.
- Accommodation search API endpoints.
- Existing tests for accommodation search or currency formatting.
- A legacy application or approved production API contract.

## 3. Jira Source Summary

| Attribute | Value |
|---|---|
| Key | EPMCDMETST-79583 |
| Issue type | Story |
| Status | Open - To Do |
| Priority | Blocker |
| Reporter | Harshavardhan Mitai |
| Assignee | Unassigned |
| Cloned to | EPMCDMETST-81443 |

The Jira description identifies the feature as an advanced filtering option, a change in accommodation search result price display, and a business need to reduce manual currency conversion.

## 4. Gaps and Proposed Enhancements

### GAP-01 - Currency selection capability is missing

- **Existing behavior:** The repository has no accommodation search or currency filter.
- **Problem:** Users cannot select USD, EUR, or GBP for accommodation price display.
- **Proposed enhancement:** Provide a single-selection currency filter with exactly three supported options.
- **Business impact:** Directly implements the requested comparison and budgeting behavior.
- **Confidence:** High that the repository does not contain the feature; medium that the target application also lacks it because no product source exists.

### GAP-02 - Price display does not include required currency metadata

- **Existing behavior:** No accommodation price display exists in the repository.
- **Problem:** The current behavior cannot show currency code and numeric identifier.
- **Proposed enhancement:** Format every accommodation price with code and identifier, such as `USD 840`.
- **Business impact:** Makes the displayed currency explicit and unambiguous.
- **Confidence:** High for repository absence; implementation source is needed for the target UI.

### GAP-03 - Currency switching behavior is undefined

- **Existing behavior:** No accommodation search results page or filter interaction exists.
- **Problem:** The ticket requires dynamic switching but does not define loading behavior, persistence, or reset behavior.
- **Proposed enhancement:** Recalculate or refetch results whenever a supported currency is selected and update prices without a full page navigation.
- **Business impact:** Supports immediate comparison between currencies.
- **Confidence:** Medium until the target UI behavior is confirmed.

### GAP-04 - Currency conversion source and accuracy are not specified

- **Existing behavior:** No exchange-rate logic or currency provider is present.
- **Problem:** Selecting a currency requires an authoritative conversion method and update policy.
- **Proposed enhancement:** Define approved exchange-rate source, refresh timing, rounding rules, fallback behavior, and stale-rate handling.
- **Business impact:** Prevents inconsistent or materially inaccurate displayed prices.
- **Confidence:** Medium; the ticket does not specify conversion rules.

### GAP-05 - No measurable UI or regression evidence exists

- **Existing behavior:** Only one demo API Jest test exists.
- **Problem:** No test demonstrates accommodation search, currency switching, or price formatting.
- **Proposed enhancement:** Add targeted functional and UI/API tests when the existing application is available.
- **Business impact:** Allows acceptance criteria to be verified.
- **Confidence:** High for repository evidence.

## 5. Proposed Functional Requirements

### FR-01 - Supported currency selection

The system shall provide an advanced filter on the accommodation search results page with these options:

- `USD 840 United States dollar`
- `EUR 978 Euro`
- `GBP 826 Pound sterling`

**Acceptance criteria:**

- The filter is visible from the accommodation search results page.
- The filter presents exactly the three supported currency options.
- A user can select one option at a time.

### FR-02 - Price display in the selected currency

The system shall display accommodation prices in the selected supported currency.

**Acceptance criteria:**

- Selecting USD changes displayed accommodation prices to US dollars.
- Selecting EUR changes displayed accommodation prices to euros.
- Selecting GBP changes displayed accommodation prices to pounds sterling.
- The selected currency remains applied while viewing the current search results.

### FR-03 - Currency code and numeric identifier

For every displayed accommodation price, the system shall show both the selected currency code and ISO numeric identifier.

**Acceptance criteria:**

- USD prices include `USD 840`.
- EUR prices include `EUR 978`.
- GBP prices include `GBP 826`.

### FR-04 - Currency switching

The system shall update displayed accommodation prices without requiring the user to restart or re-enter the accommodation search.

**Acceptance criteria:**

- Switching from USD to EUR updates the displayed prices.
- Switching from EUR to GBP updates the displayed prices.
- Switching from GBP to USD updates the displayed prices.
- The accommodation search criteria remain unchanged during switching.

### FR-05 - Unsupported or unavailable currency handling

The system shall not present unsupported currency choices and shall handle an unavailable exchange rate safely.

**Acceptance criteria:**

- No currency outside USD, EUR, and GBP is offered by this feature.
- The UI shows an explicit error or fallback state if conversion data is unavailable.
- The UI does not silently display a stale or misleading conversion.

## 6. Proposed Non-Functional Requirements

### NFR-01 - Usability

Currency names and numeric identifiers shall remain readable and unambiguous on accommodation listing screens and supported viewport sizes.

### NFR-02 - Currency formatting consistency

All supported currency prices shall use the same formatting rules for code, numeric identifier, decimal placement, thousands separators, and symbol placement.

### NFR-03 - Maintainability

Currency metadata and formatting rules shall be centralized so supported currencies can be maintained without duplicating display logic across components.

### NFR-04 - Testability

Currency selection, conversion/update behavior, formatting, unsupported input handling, and unavailable-conversion behavior shall be automated where the target UI or API is accessible.

### NFR-05 - Security

Currency selection shall not expose secrets, internal provider credentials, or provider details to browser-facing responses.

## 7. Proposed Jira Backlog

No Jira issue creation or update is recommended until requirements are approved and application evidence is available.

### Existing Story

- **Key:** EPMCDMETST-79583
- **Type:** Story
- **Summary:** Add currency-based price display filter for accommodation search results (USD/EUR/GBP)
- **Priority:** Blocker
- **Status:** Open - To Do
- **Relationship:** Cloned to EPMCDMETST-81443

### Proposed EPIC

**Summary:** Accommodation search currency display

**Business objective:** Let travelers compare accommodation prices in USD, EUR, or GBP with explicit and consistent currency information.

**Scope:**

- Currency filter UI.
- Currency price formatting.
- Conversion or provider integration when confirmed.
- Functional and automated verification.

### Proposed User Story

**As a** traveler viewing accommodation search results,
**I want** to select USD, EUR, or GBP for displayed prices,
**so that** I can compare accommodation costs without manual currency conversion.

The existing Jira Story already represents this proposal and should be used as the traceable source rather than creating a duplicate.

### Proposed Development Tasks

Tasks must not be created as approved implementation work until architecture and system evidence are available.

1. Confirm the accommodation search UI and API contracts.
2. Add supported currency metadata and centralized formatting.
3. Implement the currency filter and result update behavior.
4. Integrate the approved exchange-rate source or existing conversion service.
5. Add unit, integration, and UI tests for currency behavior.
6. Verify accessibility and supported screen layouts.

## 8. Dependencies and Constraints

- Target accommodation application or UI source is missing.
- Existing accommodation search endpoint and response model are missing.
- Approved exchange-rate provider or conversion source is unknown.
- Exchange-rate update frequency is unknown.
- Rounding and decimal-display rules are unknown.
- Currency switching persistence behavior is unknown.
- Default currency behavior is unknown.
- Whether conversion occurs in the browser, API, or an external service is unknown.
- No repository test coverage exists for the requested feature.
- The Jira ticket already declares USD, EUR, and GBP and should not be expanded to additional currencies without approval.

## 9. Assumptions

- `A-01`: The accommodation search result application is outside the current demo repository.
- `A-02`: The feature applies to accommodation search result prices, not all application prices.
- `A-03`: The currency filter controls display formatting and conversion, rather than changing the underlying availability search criteria.
- `A-04`: A search result may require conversion from a source currency to the selected currency.
- `A-05`: Currency identifiers `840`, `978`, and `826` are mandatory display values.

None of these assumptions is confirmed without implementation evidence or stakeholder clarification.

## 10. Open Questions

1. Where is the accommodation search UI and backend implementation?
2. What is the default display currency?
3. What source currency is stored for each accommodation price?
4. Which exchange-rate provider or internal service should supply conversions?
5. How frequently should exchange rates be refreshed?
6. Which rounding, decimal, and thousands-separator rules apply?
7. How should unavailable or stale exchange rates be handled?
8. Should the selected currency persist across navigation or sessions?
9. Should switching currencies trigger a backend search, a client-side conversion, or a refetch?
10. Are accessibility and supported-browser requirements defined?
11. Are loading and error states specified for currency conversion?
12. What test environments and fixtures represent realistic accommodation prices?

## 11. Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Conversion behavior is invented | Incorrect prices | Confirm source currency and exchange-rate provider |
| Missing UI source | Requirements cannot be implementation-ready | Locate the target application |
| Unsupported rounding rules | Inconsistent or misleading display | Define approved formatting rules |
| Provider outage or stale rates | Incorrect or unavailable prices | Define fallback and freshness behavior |
| Duplicate Jira Story | Unnecessary backlog duplication | Preserve EPMCDMETST-79583 and add only approved child work |
| Scope expansion | Unrelated currency features | Limit implementation to USD, EUR, and GBP |

## 12. Approval Status

**Status:** APPROVED WITH OPEN QUESTIONS

The human user approved the Jira-derived requirements baseline on 2026-12-23.

Approved scope:

- The existing Jira Story EPMCDMETST-79583 remains the source and requires no duplicate Jira Story.
- Functional requirements FR-01 through FR-05 define the currency filter, price display, numeric identifiers, switching, and unavailable-currency handling.
- Non-functional requirements NFR-01 through NFR-05 define usability, formatting, maintainability, testability, and security expectations.

Open questions in Section 10 remain unresolved and must not be converted into confirmed behavior without additional evidence or approval.

The requirements may be handed to architecture and planning. They do not authorize implementation, Jira changes, architecture decisions, or backlog creation.

No Jira issue was created or updated.
