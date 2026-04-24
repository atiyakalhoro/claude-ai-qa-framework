# /bug-report

Document a bug discovered during AI-assisted exploratory testing in structured format.

## Usage
```
/bug-report <description of the bug>
```

## Examples
```
/bug-report product images not loading on listing page
/bug-report checkout allows empty first name field
/bug-report sort by price low to high shows wrong order
```

## What Claude Does

1. Reads `memory/qa-standards.md` for bug report format and severity levels
2. Reads `memory/project-context.md` for environment and module context
3. Analyses the reported issue and assigns severity
4. Produces a structured bug report with all required fields
5. Saves output to `bug-reports/BUG-NNN.md`

## Output Format

**ID:** BUG-NNN
**Title:** <short description>
**Severity:** Critical / High / Medium / Low
**Module:** <affected module>
**Environment:** Chrome 120, macOS
**Steps to Reproduce:**
1. Step one
2. Step two
**Expected Result:** <what should happen>
**Actual Result:** <what actually happens>
**Status:** Open
