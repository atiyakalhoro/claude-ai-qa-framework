# Edge Case Test Scenarios
> Identified using Claude AI exploratory analysis — scenarios outside normal user flows

---

**TC_Edge_001**
**Title:** Verify cart persists after page refresh
**Preconditions:** User is logged in and has items in cart
**Steps:**
1. Add 2 products to cart
2. Refresh the browser page
**Expected Result:** Cart items are retained after refresh
**Priority:** High
**Type:** Edge Case

---

**TC_Edge_002**
**Title:** Verify direct URL navigation to checkout without items in cart
**Preconditions:** User is logged in with empty cart
**Steps:**
1. Manually navigate to `https://www.saucedemo.com/checkout-step-one.html`
**Expected Result:** App handles the empty state gracefully — either redirects or shows an appropriate message
**Priority:** High
**Type:** Edge Case

---

**TC_Edge_003**
**Title:** Verify behaviour when adding same product to cart multiple times
**Preconditions:** User is logged in on the products page
**Steps:**
1. Add "Sauce Labs Backpack" to cart
2. Navigate to product detail page for same product
3. Attempt to add it again
**Expected Result:** Cart quantity updates or button state changes — no duplicate entry confusion
**Priority:** Medium
**Type:** Edge Case

---

**TC_Edge_004**
**Title:** Verify all 6 products can be added to cart simultaneously
**Preconditions:** User is logged in on the products page
**Steps:**
1. Click "Add to Cart" for all 6 products on the page
2. Navigate to cart
**Expected Result:** All 6 products appear in the cart with correct names and prices
**Priority:** Medium
**Type:** Edge Case

---

**TC_Edge_005**
**Title:** Verify sort order is maintained after navigating back from product detail
**Preconditions:** User is on products page with sort set to "Price: Low to High"
**Steps:**
1. Set sort to "Price: Low to High"
2. Click on a product to view detail
3. Navigate back to products page
**Expected Result:** Sort order "Price: Low to High" is retained
**Priority:** Medium
**Type:** Edge Case

---

**TC_Edge_006**
**Title:** Verify problem_user experiences broken product images
**Preconditions:** Logged in as problem_user
**Steps:**
1. Navigate to the products page
2. Observe all product images
**Expected Result:** All product images display correctly (this is a known bug for problem_user)
**Actual Result (AI Finding):** Product images are broken — all show the same incorrect image
**Priority:** High
**Type:** Edge Case / Bug Verification
