# Functional Test Cases — Checkout Module
> Generated using Claude AI analysis of the Sauce Demo checkout flow

---

**TC_Checkout_001**
**Title:** Verify user can complete full checkout flow successfully
**Preconditions:** User is logged in and has at least one item in cart
**Steps:**
1. Click the cart icon
2. Click Checkout
3. Enter First Name: `Test`, Last Name: `User`, Zip: `12345`
4. Click Continue
5. Verify order summary is displayed
6. Click Finish
**Expected Result:** Order confirmation page displayed with "Thank you for your order!" message
**Priority:** Critical
**Type:** Functional

---

**TC_Checkout_002**
**Title:** Verify checkout overview displays correct item details
**Preconditions:** User has added a specific product to cart and proceeds to checkout
**Steps:**
1. Add "Sauce Labs Backpack" to cart
2. Proceed through checkout to the overview step
3. Observe order summary
**Expected Result:** Product name, quantity, price, and total are displayed correctly
**Priority:** High
**Type:** Functional

---

**TC_Checkout_003**
**Title:** Verify user can cancel checkout and return to cart
**Preconditions:** User is on the checkout information page
**Steps:**
1. Click Cancel on the checkout information page
**Expected Result:** User is returned to the cart page with items still present
**Priority:** Medium
**Type:** Functional

---

**TC_Checkout_004**
**Title:** Verify order total includes correct item prices
**Preconditions:** User has multiple items in cart
**Steps:**
1. Add two products to cart
2. Proceed to checkout overview
3. Verify item total vs individual prices
**Expected Result:** Item total equals sum of all individual product prices
**Priority:** High
**Type:** Functional
