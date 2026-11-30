# SauceDemo — Playwright E2E Test Automation

[![Playwright Tests](https://github.com/marcegomezcardona407/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/marcegomezcardona407/saucedemo-playwright/actions/workflows/playwright.yml)

A QA automation portfolio project focused on validating authentication and shopping cart functionality in [SauceDemo](https://www.saucedemo.com/), a public e-commerce demo application.

## Tech stack

- Playwright Test and TypeScript
- Node.js 24 and npm
- Git and GitHub Actions
- Chromium, Firefox and WebKit (configured for local execution)

## Test coverage

| Scenario | Expected result | Test file |
| --- | --- | --- |
| Successful login | Products page is displayed | `login_succes.spec.ts` |
| Invalid password | Authentication error is visible | `login.spec.ts` |
| Add three products to cart | All three products are present, each with quantity 1 | `cart.spec.ts` |

The suite includes positive and negative authentication scenarios, UI assertions, role-based locators and product-specific cart validation. It uses public demo credentials only.

## Getting started

Prerequisite: Node.js 24 and npm.

```bash
git clone https://github.com/marcegomezcardona407/saucedemo-playwright.git
cd saucedemo-playwright
npm ci
npx playwright install --with-deps chromium
```

Run the SauceDemo suite using the same command as CI:

```bash
npx playwright test tests/cart.spec.ts tests/login.spec.ts tests/login_succes.spec.ts --project=chromium
```

To watch the browser, append `--headed`. To view the HTML report:

```bash
npx playwright show-report
```

For local cross-browser testing, install all configured browsers with `npx playwright install --with-deps` and run the same suite without `--project=chromium`.

## Continuous integration

The GitHub Actions workflow runs on pushes and pull requests targeting main or master. It installs dependencies and Chromium, executes the three SauceDemo tests on Ubuntu, and uploads the HTML report as an artifact for 30 days when the run is not cancelled. CI is configured with two retries and one worker; traces are collected on the first retry.

[View workflow runs](https://github.com/marcegomezcardona407/saucedemo-playwright/actions)

## Project structure

```text
.github/workflows/playwright.yml
tests/
  cart.spec.ts
  login.spec.ts
  login_succes.spec.ts
  example.spec.ts
playwright.config.ts
package.json
package-lock.json
```

The example spec contains the original Playwright starter tests and is excluded from the SauceDemo CI suite.

## Planned improvements

- Add checkout and cart removal scenarios.
- Refactor repeated login steps into reusable fixtures or page objects.
- Expand negative test coverage and cross-browser CI.

## Author

Marcela Gómez — QA and technology project management professional.

This project is for learning and portfolio demonstration.
