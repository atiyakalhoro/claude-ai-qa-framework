# Functional Test Cases — Login Module
> Generated using Claude AI analysis of the Sauce Demo login page

---

**TC_Login_001**
**Title:** Verify successful login with valid credentials
**Preconditions:** User is on https://www.saucedemo.com
**Steps:**
1. Enter username: `standard_user`
2. Enter password: `secret_sauce`
3. Click the Login button
**Expected Result:** User is redirected to the products page (`/inventory.html`)
**Priority:** Critical
**Type:** Functional

---

**TC_Login_002**
**Title:** Verify login page displays all required elements
**Preconditions:** User navigates to https://www.saucedemo.com
**Steps:**
1. Observe the login page
**Expected Result:** Page displays username field, password field, Login button, and Swag Labs logo
**Priority:** High
**Type:** Functional

---

**TC_Login_003**
**Title:** Verify locked out user receives appropriate error message
**Preconditions:** User is on the login page
**Steps:**
1. Enter username: `locked_out_user`
2. Enter password: `secret_sauce`
3. Click Login
**Expected Result:** Error message displayed: "Epic sadface: Sorry, this user has been locked out."
**Priority:** High
**Type:** Functional

---

**TC_Login_004**
**Title:** Verify successful logout redirects to login page
**Preconditions:** User is logged in as standard_user
**Steps:**
1. Click the burger menu icon
2. Click Logout
**Expected Result:** User is redirected to the login page and session is cleared
**Priority:** High
**Type:** Functional

---

**TC_Login_005**
**Title:** Verify password field masks input characters
**Preconditions:** User is on the login page
**Steps:**
1. Click on the password field
2. Type any characters
**Expected Result:** Characters are masked and displayed as dots/asterisks
**Priority:** Medium
**Type:** Functional
