# SauceDemo — UI Test Automation (Playwright + TypeScript)

[![Playwright Tests](https://github.com/dshamsiddinov27-lang/saucedemo-playwright-tests/actions/workflows/playwright.yml/badge.svg)](https://github.com/dshamsiddinov27-lang/saucedemo-playwright-tests/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.60-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
[![Report](https://img.shields.io/badge/HTML%20report-live-blue)](https://dshamsiddinov27-lang.github.io/saucedemo-playwright-tests/)

End-to-end UI tests for [saucedemo.com](https://www.saucedemo.com), a demo e-commerce store.
The suite covers the main user journey (login → browse → cart → checkout) plus negative and
validation cases, and documents known defects in the app.

**Live test report:** https://dshamsiddinov27-lang.github.io/saucedemo-playwright-tests/ (rebuilt on every push to `main`)

## What is tested

| Area | Spec | Cases | What it checks |
|---|---|---|---|
| Login | `tests/login.spec.ts` | 7 | valid login, locked-out user, wrong password, required-field validation, protected routes, logout |
| Inventory | `tests/inventory.spec.ts` | 6 | sorting A→Z / Z→A / price ↑ / price ↓, product details match the list, every card has name, price and image |
| Cart | `tests/cart.spec.ts` | 5 | badge counter, add/remove from list and cart page, cart survives reload |
| Checkout | `tests/checkout.spec.ts` | 5 | full purchase, subtotal + 8% tax = total, required-field validation |
| Known bugs | `tests/known-bugs.spec.ts` | 2 | `problem_user` defects (duplicate images, sorting broken), kept as `test.fail()` |

**25 tests**, run in ~12 s locally. `@smoke` tag marks the 5 critical-path tests.

## Project structure

```
.
├── pages/                  # Page Object Model, one class per screen
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/
│   ├── test.ts             # custom fixtures: page objects + a logged-in session
│   └── users.ts            # test data (public demo users)
├── tests/                  # specs, grouped by feature
├── .github/workflows/      # CI: typecheck → tests → publish HTML report to Pages
└── playwright.config.ts
```

## Design decisions

- **Page Object Model.** Locators and actions live in `pages/`; specs read like test cases.
- **Custom fixtures.** `loggedIn` gives each test a fresh authenticated session, so tests are independent and run in parallel.
- **Stable locators.** Uses the site's `data-test` attributes via `testIdAttribute`, not CSS paths.
- **Data-driven cases.** Validation scenarios are parameterised tables, not copy-pasted tests.
- **Web-first assertions only.** No `waitForTimeout`; the suite was verified with `--repeat-each=3` (75/75 passed).
- **Known bugs are documented, not hidden.** `test.fail()` keeps CI green and turns red if the behaviour changes.

## Run locally

```bash
git clone https://github.com/dshamsiddinov27-lang/saucedemo-playwright-tests.git
cd saucedemo-playwright-tests
npm ci
npx playwright install chromium

npm test                 # all tests
npm run test:smoke       # only @smoke
npx playwright test --ui # interactive mode
npm run report           # open the last HTML report
```

## CI

GitHub Actions runs on every push and pull request, and every Monday so changes on the live site get caught.
Steps: `npm ci` → TypeScript typecheck → Playwright tests → HTML report uploaded as an artifact and published to GitHub Pages.
On failure you get screenshots, video and a trace.

## Test report

![Playwright HTML report](docs/report.png)

---

Author: **Dilshod Shamsiddinov**, QA Lead · [LinkedIn](https://www.linkedin.com/in/dilshod-shamsiddinov-aaa202280/)
