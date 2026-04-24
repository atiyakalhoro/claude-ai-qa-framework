# Negative Test Cases — Checkout Module
> Generated using Claude AI to identify validation gaps and error handling

---

**TC_Checkout_N001**
**Title:** Verify error when first name field is left empty at checkout
**Preconditions:** User is logged in, has item in cart, and is on checkout information page
**Steps:**
1. Leave First Name field empty
2. Enter Last Name: `User`
3. Enter Zip: `12345`
4. Click Continue
**Expected Result:** Error message: "Error: First Name is required"
**Priority:** High
**Type:** Negative

---

**TC_Checkout_N002**
**Title:** Verify error when last name field is left empty at checkout
**Preconditions:** User is on checkout information page
**Steps:**
1. Enter First Name: `Test`
2. Leave Last Name empty
3. Enter Zip: `12345`
4. Click Continue
**Expected Result:** Error message: "Error: Last Name is required"
**Priority:** High
**Type:** Negative

---

**TC_Checkout_N003**
**Title:** Verify error when zip code field is left empty at checkout
**Preconditions:** User is on checkout information page
**Steps:**
1. Enter First Name: `Test`
2. Enter Last Name: `User`
3. Leave Zip field empty
4. Click Continue
**Expected Result:** Error message: "Error: Postal Code is required"
**Priority:** High
**Type:** Negative

---

**TC_Checkout_N004**
**Title:** Verify checkout is not accessible with empty cart
**Preconditions:** User is logged in with empty cart
**Steps:**
1. Navigate directly to `/checkout-step-one.html`
**Expected Result:** User is redirected or shown an appropriate message preventing checkout with no items
**Priority:** Medium
**Type:** Negative
