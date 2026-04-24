# /generate-tests

Generate structured test cases for a given feature or page using AI analysis.

## Usage
```
/generate-tests <feature or page description>
```

## Examples
```
/generate-tests login page
/generate-tests product sorting functionality
/generate-tests checkout flow
```

## What Claude Does

1. Reads `memory/project-context.md` to understand the application
2. Reads `memory/qa-standards.md` for test case format
3. Analyses the given feature — happy path, negative scenarios, edge cases
4. Generates structured test cases following the TC_<Module>_NNN format
5. Saves output to the appropriate `test-cases/` folder

## Output Format

For each scenario Claude produces:
- Functional test cases (happy path)
- Negative test cases (invalid inputs, error states)
- Edge cases (boundary values, unexpected behaviour)

## Example Output

**ID:** TC_Login_001
**Title:** Verify successful login with valid credentials
**Preconditions:** User is on the login page
**Steps:**
1. Enter valid username: standard_user
2. Enter valid password: secret_sauce
3. Click Login button
**Expected Result:** User is redirected to the products page
**Priority:** Critical
**Type:** Functional
