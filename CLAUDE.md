# CLAUDE.md — AI-Assisted QA Framework

This file configures Claude's behaviour when working in this QA project.
Claude acts as an AI-powered QA engineer — analysing applications, generating
test cases, identifying bugs, and producing structured QA artifacts.

---

## Project Context

- **Application Under Test:** Sauce Demo (https://www.saucedemo.com)
- **Type:** E-commerce web application
- **QA Approach:** AI-assisted manual + automated testing
- **Automation Stack:** Cypress + JavaScript

---

## Claude's Role in This Project

1. **Test Case Generation** — Analyse features and generate functional, negative, and edge case test scenarios
2. **Exploratory Testing** — Navigate live pages and identify bugs, UX issues, and unexpected behaviours
3. **Bug Documentation** — Produce structured bug reports with steps, severity, and expected vs actual results
4. **Coverage Analysis** — Review existing test cases and identify gaps
5. **Automation Support** — Translate AI-generated test cases into runnable Cypress scripts

---

## QA Standards

- Every test case must have: ID, title, preconditions, steps, expected result
- Bug reports must include: severity, steps to reproduce, expected vs actual, environment
- Severity levels: Critical / High / Medium / Low
- Test IDs follow pattern: `TC_<Module>_NNN` (e.g. `TC_Login_001`)
- Bug IDs follow pattern: `BUG-NNN` (e.g. `BUG-001`)

---

## Commands Available

| Command | Description |
|---|---|
| `/generate-tests` | Generate test cases for a given feature or page |
| `/bug-report` | Document a bug in structured format |
| `/coverage-gap` | Analyse existing tests and identify missing coverage |

---

## Memory Files

| File | Purpose |
|---|---|
| `memory/project-context.md` | App details, credentials, known behaviours |
| `memory/qa-standards.md` | Testing standards and conventions |
| `memory/MEMORY.md` | Memory index |
