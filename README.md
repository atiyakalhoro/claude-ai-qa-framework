# AI-Assisted QA Framework using Claude

A complete AI-native QA workflow powered by Claude — from test case generation and exploratory testing to bug discovery and coverage analysis. This project demonstrates how Claude can be used as a core part of a professional QA process.

---

## What This Project Demonstrates

| Capability | How it's shown |
|---|---|
| AI test case generation | `test-cases/` — functional, negative & edge case test suites |
| AI exploratory testing | `bug-reports/` — real bugs found via Claude analysis |
| AI coverage analysis | `coverage-reports/` — gap analysis with prioritised recommendations |
| Claude memory management | `.claude/memory/` — persistent project context across sessions |
| Custom AI commands | `.claude/commands/` — `/generate-tests`, `/bug-report`, `/coverage-gap` |
| AI → automation pipeline | `automation/cypress/` — AI-generated tests translated to Cypress |

---

## Project Structure

```
claude-ai-qa-framework/
├── CLAUDE.md                        # Claude configuration & QA context
├── .claude/
│   ├── commands/                    # Custom slash commands
│   │   ├── generate-tests.md        # /generate-tests
│   │   ├── bug-report.md            # /bug-report
│   │   └── coverage-gap.md          # /coverage-gap
│   └── memory/
│       ├── MEMORY.md                # Memory index
│       ├── project-context.md       # App details & test users
│       └── qa-standards.md          # Test & bug report standards
├── test-cases/
│   ├── functional/                  # AI-generated functional tests
│   ├── negative/                    # AI-generated negative tests
│   └── edge-cases/                  # AI-identified edge cases
├── bug-reports/
│   ├── template.md                  # Bug report template
│   ├── BUG-001.md                   # Broken images — problem_user
│   ├── BUG-002.md                   # Empty cart checkout bypass
│   └── BUG-003.md                   # Sort order reset on back nav
├── coverage-reports/
│   └── coverage-summary.md          # AI coverage gap analysis
└── automation/
    └── cypress/e2e/                 # Cypress tests from AI test cases
        ├── login.cy.js
        └── checkout.cy.js
```

---

## Application Under Test

**Sauce Demo** — https://www.saucedemo.com
A demo e-commerce application used for QA practice and portfolio demonstration.

---

## How Claude Was Used

### 1. Test Case Generation (`/generate-tests`)
Claude analysed each page and user flow to generate structured test cases covering functional, negative, and edge case scenarios — producing 46 test scenarios across 5 modules.

### 2. Exploratory Testing (`/bug-report`)
Claude navigated live pages, tested user account types, and identified 3 real bugs including a security-relevant checkout bypass (BUG-002).

### 3. Coverage Gap Analysis (`/coverage-gap`)
Claude cross-referenced app features against written test cases and identified 10 coverage gaps with prioritised recommendations.

### 4. Memory Management
Claude maintains persistent context via `.claude/memory/` — project details, credentials, known behaviours, and QA standards are loaded automatically in every session.

### 5. Automation Translation
AI-generated test cases were translated into runnable Cypress scripts, creating an end-to-end pipeline from AI analysis to automated regression testing.

---

## Bugs Found

| ID | Title | Severity |
|---|---|---|
| BUG-001 | Broken product images for problem_user | High |
| BUG-002 | Checkout accessible via direct URL with empty cart | Medium |
| BUG-003 | Sort order resets after back navigation | Medium |

---

## Coverage Summary

- **46 scenarios** identified across 5 modules
- **78% coverage** achieved
- **10 gaps** identified and prioritised

---

## Tech Stack

- **AI Tool:** Claude (Anthropic)
- **Automation:** Cypress + JavaScript
- **Documentation:** Markdown
- **CI/CD:** GitHub Actions ready
