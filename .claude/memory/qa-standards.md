---
name: QA Standards
description: Test case format, bug report format, severity levels and naming conventions
type: reference
---

## Test Case Format

```
**ID:** TC_<Module>_NNN
**Title:** Verify <action> <condition>
**Preconditions:** <what must be true before the test>
**Steps:**
1. Step one
2. Step two
**Expected Result:** <what should happen>
**Priority:** Critical / High / Medium / Low
**Type:** Functional / Negative / Edge Case
```

## Bug Report Format

```
**ID:** BUG-NNN
**Title:** <short description>
**Severity:** Critical / High / Medium / Low
**Module:** <affected module>
**Environment:** Browser, OS
**Steps to Reproduce:**
1. Step one
2. Step two
**Expected Result:** <what should happen>
**Actual Result:** <what actually happens>
**Status:** Open / In Progress / Resolved
```

## Severity Levels

| Level | Definition |
|---|---|
| Critical | App crash, data loss, login broken, blocker |
| High | Core feature broken, major UX failure |
| Medium | Feature partially broken, workaround exists |
| Low | Minor UI issue, typo, cosmetic defect |

## Naming Conventions

- Test IDs: `TC_<Module>_NNN` — e.g. `TC_Login_001`
- Bug IDs: `BUG-NNN` — e.g. `BUG-001`
- Modules: Login, Products, Cart, Checkout, Navigation
