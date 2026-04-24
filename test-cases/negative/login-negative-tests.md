# Negative Test Cases — Login Module
> Generated using Claude AI to identify failure scenarios and error handling

---

**TC_Login_N001**
**Title:** Verify error message when logging in with invalid username
**Preconditions:** User is on the login page
**Steps:**
1. Enter username: `invalid_user`
2. Enter password: `secret_sauce`
3. Click Login
**Expected Result:** Error message: "Epic sadface: Username and password do not match any user in this service"
**Priority:** High
**Type:** Negative

---

**TC_Login_N002**
**Title:** Verify error message when logging in with invalid password
**Preconditions:** User is on the login page
**Steps:**
1. Enter username: `standard_user`
2. Enter password: `wrongpassword`
3. Click Login
**Expected Result:** Error message displayed indicating incorrect credentials
**Priority:** High
**Type:** Negative

---

**TC_Login_N003**
**Title:** Verify error when username field is left empty
**Preconditions:** User is on the login page
**Steps:**
1. Leave username field empty
2. Enter password: `secret_sauce`
3. Click Login
**Expected Result:** Error message: "Epic sadface: Username is required"
**Priority:** High
**Type:** Negative

---

**TC_Login_N004**
**Title:** Verify error when password field is left empty
**Preconditions:** User is on the login page
**Steps:**
1. Enter username: `standard_user`
2. Leave password field empty
3. Click Login
**Expected Result:** Error message: "Epic sadface: Password is required"
**Priority:** High
**Type:** Negative

---

**TC_Login_N005**
**Title:** Verify error when both fields are left empty
**Preconditions:** User is on the login page
**Steps:**
1. Leave both fields empty
2. Click Login
**Expected Result:** Error message prompting user to enter username
**Priority:** Medium
**Type:** Negative

---

**TC_Login_N006**
**Title:** Verify login field rejects SQL injection attempt
**Preconditions:** User is on the login page
**Steps:**
1. Enter username: `' OR '1'='1`
2. Enter password: `' OR '1'='1`
3. Click Login
**Expected Result:** Login fails with credential error — no unauthorised access granted
**Priority:** Critical
**Type:** Negative / Security
