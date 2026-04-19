# Athyna QA — Automation Setup

![Cypress Tests](https://github.com/CleytonCLois/athyna-qa-automation/actions/workflows/cypress.yml/badge.svg)

## What this covers

This suite automates the core post-login flows for the Athyna talent platform (`https://app.athyna.com`) across three areas:

| Spec | Description |
|---|---|
| `auth/login.cy.ts` | Login page renders all form elements, submit disabled when empty, invalid credentials stay on page, valid credentials redirect to `/dashboard`, session persists across navigation |
| `dashboard/dashboard.cy.ts` | Dashboard loads at correct URL, main content and navigation visible, personalised greeting rendered, jobs and applications sections present, talent role does not see "Request Talent", sidebar links navigate correctly |
| `jobs/job-board.cy.ts` | Page heading and subtitle visible, search input present, at least one job loads, keyword search updates results, external apply buttons have valid URLs, scroll loads more results, unmatched search shows empty state |

Credentials are never hardcoded — loaded from `cypress.env.json` locally and from GitHub Secrets in CI.

---

## Project structure

```
.
├── .github/
│   └── workflows/
│       └── cypress.yml          # GitHub Actions CI pipeline
├── cypress/
│   ├── e2e/
│   │   ├── auth/
│   │   │   └── login.cy.ts      # Authentication specs
│   │   ├── dashboard/
│   │   │   └── dashboard.cy.ts  # Dashboard specs
│   │   └── jobs/
│   │       └── job-board.cy.ts  # Job board specs
│   ├── fixtures/
│   │   └── user.json            # Shared route constants
│   ├── pages/
│   │   ├── LoginPage.ts         # Page Object — login screen
│   │   ├── DashboardPage.ts     # Page Object — talent dashboard
│   │   └── JobBoardPage.ts      # Page Object — job board
│   └── support/
│       ├── commands.ts          # Custom command: login()
│       └── e2e.ts               # Support entry point
├── .gitignore
├── cypress.config.ts
├── cypress.env.json.example     # Credential template (safe to commit)
├── package.json
├── README.md
└── tsconfig.json
```

---

## How to run locally

### 1. Clone the repository

```bash
git clone https://github.com/CleytonCLois/athyna-qa-automation.git
cd athyna-qa-automation
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up credentials

```bash
cp cypress.env.json.example cypress.env.json
```

Edit `cypress.env.json` with your Athyna talent account credentials:

```json
{
  "email": "your-email@example.com",
  "password": "your-password"
}
```

> `cypress.env.json` is listed in `.gitignore` and will never be committed.

### 4. Run the tests

| Command | Description |
|---|---|
| `npm run cy:open` | Opens the Cypress interactive UI |
| `npm run cy:run` | Runs all specs headlessly |
| `npm run cy:run:chrome` | Runs all specs in Chrome |
| `npm run cy:run:auth` | Runs only the auth specs |
| `npm run cy:run:dashboard` | Runs only the dashboard specs |
| `npm run cy:run:jobs` | Runs only the job board specs |

---

## Design decisions

### Page Object Model
All selectors and interactions are encapsulated in `cypress/pages/`. A selector change only requires editing one file, not hunting through every spec.

### `cy.session()` for login caching
The custom `cy.login()` command wraps the UI login inside `cy.session()`. Cypress reuses the cached session for subsequent tests in the same run instead of repeating the full login flow each time, making the suite meaningfully faster.

### Semantic and text-based selectors
Selectors use standard HTML attributes (`id`, `type`), semantic elements (`nav`, `main`, `h1`), and `cy.contains()` with text patterns. This keeps the suite readable and avoids brittle dependency on implementation-specific class names.

### Retry on CI
`retries: { runMode: 1 }` in `cypress.config.ts` gives each test one automatic retry in CI to absorb transient network delays without masking real failures.

### Screenshots on failure
The GitHub Actions pipeline uploads screenshots as artifacts when a test fails, so failures can be diagnosed without re-running locally.

---

## CI/CD

Tests run automatically on every push and pull request to `main` via GitHub Actions.

### Adding secrets to GitHub

1. Repository → **Settings** → **Secrets and variables** → **Actions**
2. Add two secrets:
   - `CYPRESS_EMAIL` — talent account email
   - `CYPRESS_PASSWORD` — talent account password

---

## Tech stack

- **Cypress 13** — E2E test runner
- **TypeScript** — type-safe specs and page objects
- **GitHub Actions** — CI pipeline with screenshot artifact upload on failure
