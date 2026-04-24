// Login Test Suite
// AI-generated test cases translated into Cypress automation

describe('Login Module', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
  })

  // TC_Login_001
  it('should login successfully with valid credentials', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory.html')
  })

  // TC_Login_003
  it('should show error for locked out user', () => {
    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('contain', 'Sorry, this user has been locked out')
  })

  // TC_Login_N003
  it('should show error when username is empty', () => {
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('contain', 'Username is required')
  })

  // TC_Login_N004
  it('should show error when password is empty', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('contain', 'Password is required')
  })

  // TC_Login_N001
  it('should show error for invalid credentials', () => {
    cy.get('[data-test="username"]').type('invalid_user')
    cy.get('[data-test="password"]').type('wrongpassword')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('contain', 'do not match')
  })

  // TC_Login_004
  it('should logout successfully and redirect to login page', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="logout-sidebar-link"]').click()
    cy.url().should('eq', 'https://www.saucedemo.com/')
  })
})
