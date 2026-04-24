# QA Coverage Summary — Sauce Demo
> Generated using Claude AI coverage gap analysis (/coverage-gap command)

---

## Overall Coverage

| Module | Total Scenarios | Covered | Gaps |
|---|---|---|---|
| Login | 12 | 11 | 1 |
| Products | 10 | 7 | 3 |
| Cart | 8 | 6 | 2 |
| Checkout | 10 | 8 | 2 |
| Navigation | 6 | 4 | 2 |
| **Total** | **46** | **36** | **10** |

**Coverage Rate: 78%**

---

## Bugs Discovered via AI-Assisted Testing

| ID | Title | Severity | Status |
|---|---|---|---|
| BUG-001 | Broken product images for problem_user | High | Open |
| BUG-002 | Checkout accessible via direct URL with empty cart | Medium | Open |
| BUG-003 | Sort order resets after back navigation | Medium | Open |

---

## Coverage Gaps Identified by Claude

### High Priority Gaps

- [ ] **Cross-browser testing** — Tests only executed on Chrome. Firefox and Safari coverage missing.
- [ ] **Session timeout behaviour** — No tests verify what happens when session expires mid-checkout
- [ ] **Concurrent cart modifications** — No tests for adding/removing items in rapid succession

### Medium Priority Gaps

- [ ] **performance_glitch_user checkout** — Slow load behaviour not verified end-to-end
- [ ] **Accessibility testing** — Keyboard navigation and screen reader compatibility not tested
- [ ] **Mobile viewport** — No tests for responsive layout on mobile screen sizes

### Low Priority Gaps

- [ ] **Browser back/forward button** — Navigation history behaviour across all steps
- [ ] **Special characters in checkout fields** — Input validation for non-ASCII characters
- [ ] **Long product names** — UI truncation behaviour not verified
- [ ] **Rapid logout/login** — Session handling under rapid authentication cycling

---

## AI Testing Approach

Claude was used to:
1. Analyse the application's feature map from the live URL
2. Generate functional, negative, and edge case test scenarios
3. Execute exploratory testing by navigating live pages
4. Identify gaps by cross-referencing app features vs written test cases
5. Prioritise gaps by business impact and risk

---

## Recommendations

| Action | Priority |
|---|---|
| Fix BUG-002 (empty cart checkout bypass) | High |
| Add cross-browser test runs | High |
| Cover session timeout scenarios | Medium |
| Add mobile viewport test pass | Medium |
| Accessibility audit | Low |
