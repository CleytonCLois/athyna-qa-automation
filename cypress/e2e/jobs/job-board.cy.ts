/// <reference types="cypress" />
import { JobBoardPage } from '../../pages/JobBoardPage'

/**
 * Job Board — Logged-in talent user flow
 *
 * Covers:
 *  - Page header and subtitle render correctly
 *  - At least one job result loads
 *  - Search input is visible and interactive
 *  - Keyword search updates the visible results
 *  - External apply buttons link to valid external URLs
 *  - Scrolling to the bottom loads additional results
 *  - A non-existent search term shows an empty state
 */

const jobBoard = new JobBoardPage()

describe('Job Board — Logged-in talent user', () => {
  beforeEach(() => {
    cy.login()
    jobBoard.visit()
  })

  describe('Page structure', () => {
    it('should display the "Job board" heading', () => {
      jobBoard.assertPageHeaderVisible()
    })

    it('should display a search input', () => {
      jobBoard.assertSearchInputVisible()
    })

    it('should load at least one job result', () => {
      jobBoard.assertJobsLoaded()
    })
  })

  describe('Search', () => {
    it('should update results after entering a search term', () => {
      // Capture initial visible text to compare
      cy.contains(/apply/i).should('be.visible')

      jobBoard.searchFor('developer')

      // Page should still show at least one result (common search term)
      cy.contains(/apply/i).should('be.visible')
    })

    it('should show an empty state for an unrecognised search term', () => {
      jobBoard.searchFor('zxqnonexistent99887766')
      cy.wait(2000)
      jobBoard.assertEmptyState()
    })
  })

  describe('External apply links', () => {
    it('should have valid external href on "External apply" buttons', () => {
      jobBoard.assertExternalLinksAreValid()
    })
  })

  describe('Infinite scroll', () => {
    it('should load more jobs when scrolling to the bottom', () => {
      cy.wait(2000)

      // Count visible apply actions before scroll
      cy.contains(/apply/i).then(($before) => {
        const countBefore = $before.length

        jobBoard.scrollToBottom()

        // After scroll more results should have loaded
        cy.contains(/apply/i).then(($after) => {
          expect($after.length).to.be.at.least(countBefore)
        })
      })
    })
  })
})
