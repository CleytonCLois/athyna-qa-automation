/// <reference types="cypress" />
import { DashboardPage } from '../../pages/DashboardPage'

/**
 * Dashboard — Logged-in talent user flow
 *
 * Covers:
 *  - Dashboard loads and URL is correct
 *  - Main content area is present
 *  - A personalised greeting heading is visible
 *  - Sidebar navigation is visible
 *  - Recommended jobs or a jobs section appears
 *  - Applications section is referenced on the page
 *  - Talent users do not see the "Request Talent" button
 *  - Clicking a jobs link navigates to /jobs
 *  - Clicking an applications link navigates to /applications
 */

const dashboard = new DashboardPage()

describe('Dashboard — Logged-in talent user', () => {
  beforeEach(() => {
    cy.login()
    dashboard.visit()
  })

  describe('Page loads', () => {
    it('should land on /dashboard', () => {
      dashboard.assertLoaded()
    })

    it('should render the main content area', () => {
      cy.get('main').should('exist').and('be.visible')
    })
  })

  describe('Layout elements', () => {
    it('should display a greeting or heading', () => {
      dashboard.assertGreetingVisible()
    })

    it('should display the sidebar navigation', () => {
      dashboard.assertNavigationVisible()
    })

    it('should show a jobs section on the dashboard', () => {
      dashboard.assertJobsSectionVisible()
    })

    it('should reference applications somewhere on the page', () => {
      dashboard.assertApplicationsSectionVisible()
    })
  })

  describe('Role-based content', () => {
    it('should NOT show a "Request Talent" button for talent users', () => {
      dashboard.assertNoRequestTalentButton()
    })
  })

  describe('Navigation', () => {
    it('should navigate to /jobs from the sidebar', () => {
      dashboard.navigateToJobBoard()
      cy.url().should('include', '/jobs')
    })

    it('should navigate to /applications from the dashboard', () => {
      dashboard.navigateToApplications()
      cy.url().should('include', '/applications')
    })
  })
})
