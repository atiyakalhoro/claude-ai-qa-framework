# /coverage-gap

Analyse existing test cases for a module and identify missing coverage areas.

## Usage
```
/coverage-gap <module name>
```

## Examples
```
/coverage-gap login
/coverage-gap checkout
/coverage-gap product listing
```

## What Claude Does

1. Reads all existing test cases in `test-cases/` for the given module
2. Reads `memory/project-context.md` to understand all features of the module
3. Cross-references what is tested vs what exists in the app
4. Identifies untested scenarios, missing negative tests, and edge cases
5. Produces a prioritised gap analysis report

## Output Format

### Coverage Summary
- Total scenarios identified: X
- Currently covered: X
- Gaps found: X

### Missing Test Cases (Prioritised)

**HIGH PRIORITY**
- [ ] Scenario description
- [ ] Scenario description

**MEDIUM PRIORITY**
- [ ] Scenario description

**LOW PRIORITY**
- [ ] Scenario description

### Recommendation
Summary of what to automate vs keep manual.
