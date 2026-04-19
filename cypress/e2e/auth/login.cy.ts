/// <reference types="cypress" />
import { LoginPage } from '../../pages/LoginPage'

/**
 * Auth — Login flow
 *
 * Covers:
 *  - Login page renders email, password and submit elements
 *  - Submit becomes enabled after filling both fields
 *  - Invalid credentials keep the user on the login page
 *  - Valid credentials redirect to /dashboard
 *  - Cached session allows navigating without re-logging in
 */

const loginPage = new LoginPage()

describe('Auth — Login', () => {
  describe('Login page structure', () => {
    beforeEach(() => {
      loginPage.visit()
    })

    it('should display email input, password input, and submit button', () => {
      loginPage.assertPageVisible()
    })

    it('should display the submit button', () => {
      loginPage.assertSubmitButtonPresent()
    })

    it('should enable submit after both fields are filled', () => {
      cy.get('input[id="email"]').type('test@example.com')
      cy.get('input[id="password"]').type('somepassword')
      cy.get('button[type="submit"]').should('not.be.disabled')
    })
  })

  describe('Invalid credentials', () => {
    beforeEach(() => {
      loginPage.visit()
    })

    it('should remain on the login page after submitting wrong credentials', () => {
      loginPage.loginWith('wrong@example.com', 'wrongpassword')
      loginPage.assertStillOnLoginPage()
    })
  })

  describe('Successful login', () => {
    it('should redirect to /dashboard with valid credentials', () => {
      cy.login()
      cy.visit('/')
      loginPage.assertLoggedIn()
    })

    it('should keep the user logged in when navigating to other pages', () => {
      cy.login()
      cy.visit('/dashboard')
      cy.url().should('include', '/dashboard')
      cy.get('main').should('exist')
    })
  })
})
