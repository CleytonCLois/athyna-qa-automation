/**
 * LoginPage — Page Object for the Athyna login screen.
 * Selectors identified by inspecting https://www.app.athyna.com in DevTools.
 */
export class LoginPage {
  private readonly emailInput = 'input[id="email"]'
  private readonly passwordInput = 'input[id="password"]'
  private readonly submitButton = 'button[type="submit"]'

  visit() {
    cy.visit('/')
    return this
  }

  assertPageVisible() {
    cy.get(this.emailInput).should('be.visible')
    cy.get(this.passwordInput).should('be.visible')
    cy.get(this.submitButton).should('be.visible')
    return this
  }

  assertSubmitButtonPresent() {
    cy.get(this.submitButton).should('exist').and('be.visible')
    return this
  }

  loginWith(email: string, password: string) {
    cy.get('form').within(() => {
      cy.wait(500)
      cy.get(this.emailInput).click({ force: true }).type(email)
      cy.get(this.passwordInput).click({ force: true }).type(password)
      cy.get(this.submitButton).click()
    })
    return this
  }

  assertLoggedIn() {
    cy.url({ timeout: 15000 }).should('include', '/dashboard')
    return this
  }

  assertStillOnLoginPage() {
    cy.url({ timeout: 10000 }).should('include', '/auth/login')
    return this
  }
}
