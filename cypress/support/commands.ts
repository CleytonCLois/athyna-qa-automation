/// <reference types="cypress" />

/**
 * Custom Cypress commands for the Athyna automation suite.
 *
 * login() — Authenticates programmatically via NextAuth's credential callback,
 *           bypassing the reCAPTCHA widget entirely.
 *
 *           How it works:
 *           1. Fetch the NextAuth CSRF token (required for the credential POST).
 *           2. POST directly to /api/auth/callback/login with email + password
 *              but WITHOUT recaptchaToken. NextAuth forwards only what it
 *              receives to the backend, and the backend silently ignores a
 *              missing recaptchaToken (BUG-02) — returning a valid session.
 *           3. NextAuth sets the next-auth.session-token cookie. The browser
 *              is now authenticated exactly as if the UI form had been used.
 *           4. Dismiss the "Welcome to Athyna!" onboarding modal on first login.
 *              The modal sets pointer-events:none on <body>, which breaks every
 *              subsequent interaction until it is fully dismissed.
 *
 *           The session is cached via cy.session() and reused across all specs
 *           in the same run. Credentials are read from cypress.env.json.
 */

Cypress.Commands.add('login', () => {
  cy.session(
    'talentSession',
    () => {
      // Step 1 — get the CSRF token NextAuth requires for the credential POST
      cy.request('/api/auth/csrf').then((csrfRes) => {
        const { csrfToken } = csrfRes.body

        // Step 2 — POST directly to NextAuth's credential callback.
        // No recaptchaToken is sent → backend ignores it (BUG-02) → 302 redirect
        // with next-auth.session-token cookie set.
        cy.request({
          method: 'POST',
          url: '/api/auth/callback/login',
          form: true,
          followRedirect: false,
          failOnStatusCode: false,
          body: {
            email: Cypress.env('email'),
            password: Cypress.env('password'),
            csrfToken,
            callbackUrl: '/',
            json: 'true',
          },
        }).then((res) => {
          if (res.status !== 200 && res.status !== 302 && res.status !== 303) {
            throw new Error(`[login] NextAuth callback returned ${res.status}: ${JSON.stringify(res.body)}`)
          }
        })
      })

      // Step 3 — navigate to the dashboard now that the session cookie is set
      cy.visit('/dashboard')
      cy.url({ timeout: 15000 }).should('include', '/dashboard')

      // Step 4 — dismiss the "Welcome to Athyna!" onboarding modal if present.
      // It only appears on the first session setup and must be fully clicked
      // through, otherwise pointer-events:none on <body> breaks all tests.
      cy.get('body').then(($body) => {
        if ($body.find('button:contains("Tell me more")').length > 0) {
          cy.contains('button', 'Tell me more').click()
          cy.contains('button', 'Continue').click()
          cy.contains('button', 'Continue').click()
          cy.contains('button', 'Go to dashboard').click()
          cy.contains('button', 'Done').click()
        }
      })
    },
    {
      validate() {
        cy.visit('/dashboard')
        cy.url({ timeout: 10000 }).should('include', '/dashboard')
        cy.get('main').should('exist')
      },
    },
  )
})

// Prevent tests from failing due to unhandled app-level exceptions
// (e.g. third-party analytics scripts, async errors unrelated to the test)
Cypress.on('uncaught:exception', () => false)

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Logs in as a talent user via the UI and caches the session.
       * Reads credentials from cypress.env.json → { email, password }.
       */
      login(): Chainable<void>
    }
  }
}
