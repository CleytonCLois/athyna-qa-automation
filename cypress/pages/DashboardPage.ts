/**
 * DashboardPage — Page Object for the Athyna talent dashboard.
 * Selectors identified by inspecting https://app.athyna.com/dashboard in DevTools.
 */
export class DashboardPage {
  visit() {
    cy.visit('/dashboard')
    return this
  }

  assertLoaded() {
    cy.url().should('include', '/dashboard')
    cy.get('main').should('exist')
    return this
  }

  assertGreetingVisible() {
    cy.get('h1, h2').first().should('be.visible').and('not.be.empty')
    return this
  }

  assertNavigationVisible() {
    cy.get('a[href="/jobs"]').should('be.visible')
    return this
  }

  assertJobsSectionVisible() {
    cy.contains(/recommended jobs|jobs/i).should('exist')
    return this
  }

  assertApplicationsSectionVisible() {
    cy.contains(/applications/i).should('be.visible')
    return this
  }

  assertNoRequestTalentButton() {
    cy.contains('button, a', /request talent/i).should('not.exist')
    return this
  }

  clickFirstJobCard() {
    cy.contains('a', /apply|view/i).first().click()
    return this
  }

  navigateToJobBoard() {
    cy.get('a[href="/jobs"]').first().click()
    return this
  }

  navigateToApplications() {
    cy.get('a[href="/applications"]').first().click()
    return this
  }
}
