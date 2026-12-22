# Code Review — Demo API

**Review date:** 2026-12-08  
**Status:** BLOCKED for acceptance against the full API-modernization plan; demo-contract review completed.  
**Scope:** Findings-only review. No application code was changed.

## Review basis and limitations

The requested baseline paths `docs/requirements.md`, `docs/architecture.md`, and `docs/impl-plan.md` are absent. This review used the available ticket-folder equivalents:

- `docs/EPMCDMETST-75773/requirementAnalysis_output.md`
- `docs/EPMCDMETST-75773/architecture.md`
- `docs/EPMCDMETST-75773/impl-plan.md`
- Root `openapi.yaml`

The requirements baseline is approved with open questions. The architecture is approved for Design Review only. The plan excludes the demo endpoint and says implementation is not authorized. The user's later demo-only authorization is recorded in `implementation_output.md`, but the approved plan has not been updated. Accordingly, the implementation can only be assessed against the demo contract, not as the approved production API migration.

## Findings

### Medium — Centralized error handling is absent

**Area:** Error Handling, Security  
**Reference:** `src/API/app.ts:6`

The Express app mounts the demo router without a centralized error middleware. This does not meet FR-04 in the requirements baseline or the proposed architecture. Unexpected errors therefore use Express's default handling; in a non-production environment, that may expose stack traces and does not provide a stable API error response.

**Impact:** Error responses are not centrally controlled or verified, and future failing handlers may return framework-generated responses or internal details.

**Recommended fix:** Add centralized error middleware with an approved safe response shape and status mapping, and test its behavior. Confirm error-contract details before treating the app as the production API foundation.

### Medium — Vulnerable transitive development dependency

**Area:** Dependency Safety  
**References:** `package-lock.json:2728-2733`, `package.json:23-24`

`package-lock.json` pins `glob@7.2.3` in the Jest/ts-jest development dependency tree. `npm audit` reports 19 moderate advisories associated with the test toolchain, including the glob advisory. `npm audit --omit=dev` reports zero runtime dependency vulnerabilities.

**Impact:** The development/test toolchain remains exposed to the reported advisory. The audit's suggested `npm audit fix --force` path proposes a breaking Jest downgrade.

**Recommended fix:** Resolve the advisory with a compatible Jest/ts-jest dependency update or another reviewed dependency strategy. Re-run the test suite and audit; do not apply the proposed force fix without compatibility review.

### Medium — Implementation plan does not reflect the authorized exception

**Area:** Correctness, Traceability  
**References:** `docs/EPMCDMETST-75773/impl-plan.md:24-27`, `docs/EPMCDMETST-75773/impl-plan.md:219`, `src/API/routes/demo.ts:5`

The plan still lists the demo endpoint as out of scope and implementation as not authorized. The user later explicitly authorized implementing this demo endpoint, but the plan remains unchanged.

**Impact:** The demo implementation cannot be traced to an approved plan task, and its status can be confused with approval for production API work.

**Recommended fix:** Record the approved demo-only exception and its non-production boundary in the plan, or continue to classify this code strictly as an unplanned prototype. Do not treat it as evidence of legacy parity.

### Low — Port validation has no boundary tests

**Area:** Test Coverage  
**References:** `src/API/server.ts:3-6`, `src/API/__tests__/demo.test.ts:35-48`

The server validates `PORT`, but tests cover only the demo response and an undefined route. There are no tests for the default port or invalid/out-of-range `PORT` values.

**Impact:** A regression in startup configuration validation could go unnoticed.

**Recommended fix:** Add focused tests for the default and invalid/boundary port values, or explicitly leave startup configuration outside the demo-only test scope.

## Review checklist

| Area | Result |
|---|---|
| Correctness | The response matches the demo OpenAPI contract. Legacy parity cannot be determined from the available source or contract. The plan traceability issue is recorded above. |
| Security | No hardcoded secrets or user-controlled input are present in this endpoint. Centralized safe error handling is missing (Finding 1). |
| Error Handling | Centralized error middleware is missing (Finding 1). |
| Test Coverage | The two HTTP tests cover status, JSON content type, response body, and an undefined route. Startup configuration boundaries are untested (Finding 4). |
| Code Clarity | The implementation is small and readable; TypeScript is strict. No material clarity issue found. |
| DRY Principle | No material duplicated logic found. |
| Dependency Safety | Nineteen moderate advisories were reported in the development toolchain; the production dependency audit reported zero (Finding 2). |

## Automation-specific checks

- The Jest test uses an ephemeral localhost port, has no fixed sleeps, and closes the server after the tests.
- Assertions check HTTP status, content type, and the full response body.
- No Playwright automation files were present; the available API test is a Jest HTTP-level test.

## Verification

- `npm test` — passed; 1 suite, 2 tests.
- `npm run build` — passed.
- `npm audit` — 19 moderate advisories, confined to development/test dependencies in the reported tree.
- `npm audit --omit=dev` — 0 vulnerabilities.

## Files reviewed

- `src/API/app.ts`
- `src/API/routes/demo.ts`
- `src/API/server.ts`
- `src/API/__tests__/demo.test.ts`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `jest.config.cjs`
- `openapi.yaml`
- Ticket-folder requirements, architecture, plan, and implementation output documents listed above.

## Final status

**BLOCKED** for acceptance against the full API-modernization plan because the requested root baseline files are missing, the available architecture is not approved as an implementation baseline, and the plan still excludes this demo endpoint. The implementation was reviewed narrowly against the demo contract; findings above remain for human disposition.