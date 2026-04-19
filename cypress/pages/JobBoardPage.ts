/**
 * JobBoardPage — Page Object for the Athyna job board.
 * Selectors identified by inspecting https://app.athyna.com/jobs in DevTools.
 */
export class JobBoardPage {
  private readonly searchInput = 'input[placeholder*="Search"], input[type="search"], input[name*="search"], input[id*="search"]'
  private readonly jobCard = '[class*="job"], [class*="card"], li'

  visit() {
    cy.visit('/jobs')
    return this
  }

  assertPageHeaderVisible() {
    cy.contains('h1', /job board/i).should('be.visible')
    cy.contains(/search and apply/i).should('be.visible')
    return this
  }

  assertJobsLoaded() {
    cy.contains(/apply/i, { timeout: 15000 }).should('be.visible')
    return this
  }

  assertSearchInputVisible() {
    cy.get('input').filter(':visible').first().should('exist')
    return this
  }

  searchFor(term: string) {
    cy.get('input').filter(':visible').first().clear().type(term).type('{enter}')
    cy.wait(2000)
    return this
  }

  assertExternalLinksAreValid() {
    cy.get('[data-testid="job-item"]').first().then(($jobItem) => {
      const externalLinks = $jobItem.find('a[href^="http"]').toArray().filter(
        (el) => !(el as HTMLAnchorElement).href.includes('app.athyna.com'),
      )

      if (externalLinks.length > 0) {
        cy.wrap(externalLinks[0])
          .should('have.attr', 'href')
          .and('match', /^https?:\/\//)
      } else {
        cy.wrap($jobItem)
          .find('[data-testid="applied-badge"]')
          .should('exist')
      }
    })
    return this
  }

  assertEmptyState() {
    cy.contains(/no jobs found|no results/i).should('be.visible')
    return this
  }

  scrollToBottom() {
    cy.scrollTo('bottom', { ensureScrollable: false })
    cy.get('li').last().scrollIntoView()
    cy.wait(2000)
    return this
  }

  getApplyButtonCount() {
    return cy.contains(/apply/i)
  }
}
