// Checkout Test Suite
// AI-generated test cases translated into Cypress automation

describe('Checkout Module', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-link"]').click()
  })

  // TC_Checkout_001
  it('should complete full checkout flow successfully', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="firstName"]').type('Test')
    cy.get('[data-test="lastName"]').type('User')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()
    cy.get('[data-test="complete-header"]').should('contain', 'Thank you for your order')
  })

  // TC_Checkout_N001
  it('should show error when first name is empty', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="lastName"]').type('User')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'First Name is required')
  })

  // TC_Checkout_N002
  it('should show error when last name is empty', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="firstName"]').type('Test')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'Last Name is required')
  })

  // TC_Checkout_N003
  it('should show error when zip code is empty', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="firstName"]').type('Test')
    cy.get('[data-test="lastName"]').type('User')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'Postal Code is required')
  })

  // TC_Checkout_003
  it('should return to cart when cancel is clicked', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="cancel"]').click()
    cy.url().should('include', '/cart.html')
  })

  // BUG-002 verification
  it('should not allow checkout with empty cart via direct URL', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.visit('https://www.saucedemo.com/checkout-step-one.html')
    cy.url().should('not.include', 'checkout-step-one')
  })
})
