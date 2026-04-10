# Playwright E2E sample (TypeScript)

A **small, readable** end-to-end test project for a portfolio or GitHub. It demonstrates **Page Object Model**, a **central page registry**, **Playwright fixtures**, and **locale-aware** assertions—without extra business-specific code.

---

## What this sample shows

| Practice | Where |
|----------|--------|
| Page Object Model | `src/pages/app/**` |
| Lazy page wiring (`PageObjectManager`) | `src/pages/pageObjectManager/PageObjectManager.ts` |
| Custom `test` fixture (`pom`) | `src/pages/setup/setupTest.ts` |
| Shared steps | `test.step()` in `tests/Login.spec.ts` |
| i18n for assertions | `src/locales/`, `src/utils/translation.ts` |
| Reusable UI helpers | `src/utils/reusables/` |

---

## Stack

- [Playwright Test](https://playwright.dev/) (`@playwright/test`)
- TypeScript
- [dotenv](https://github.com/motdotla/dotenv) for local `.env` (not committed)
- Optional: [Allure](https://docs.qameta.io/allure/) (`allure-playwright` + `allure-commandline` in `playwright.config.ts`)

---

## Prerequisites

- Node.js **18+** (LTS recommended; CI uses Node 20)
- npm

---

## Quick start

```bash
npm install
npx playwright install
cp .env.example .env
# Set APP_BASE_URL (full login URL) and PLAYWRIGHT_BASE_URL (same origin, no /login).
```

Then:

```bash
npm run test              # headless (CI-friendly)
npm run test:headed       # headed browser
npm run test:ui           # Playwright UI mode
npm run report            # HTML report after a run
```

---

## Configuration

| Variable | Purpose |
|----------|---------|
| `APP_BASE_URL` | Full URL to the **login** page (`navigateToLoginPage` uses this) |
| `PLAYWRIGHT_BASE_URL` | App origin for `baseURL` (e.g. relative `goto` if you add them) |
| `LANGUAGE` | `en` or `ar` — must match keys in `src/locales/` |
| `LOCALE` | Optional; browser locale override (defaults to `en` in `playwright.config.ts`) |

See `.env.example`.

---

## Project layout

```
src/
  pages/
    app/                   # login, OTP, sidebar, dashboard (rename to your product area)
    pageObjectManager/     # register page objects here
    setup/                 # fixture + global navigation
  utils/reusables/         # ui / wait / assert helpers
  locales/                 # en.json, ar.json
  testData/fixtures/       # credentials (placeholders only in repo)
tests/
  Login.spec.ts
playwright.config.ts
LICENSE
```

---

## CI

- **GitHub Actions:** [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) installs dependencies and runs `playwright test --list` so the default pipeline stays **green without secrets**. Swap in `npm run test` once you add `APP_BASE_URL` / `PLAYWRIGHT_BASE_URL` as repository secrets.
- **Jenkins:** see [`Jenkinsfile`](Jenkinsfile) for a headless run + Allure (adjust agents and notifications as needed).

---

## Quality notes (for reviewers)

- **Traces & video** are retained **on failure** only (`playwright.config.ts`) to keep artifacts small.
- **Per-test timeout** is 3 minutes; adjust if your environment is slower.
- **`.env` is gitignored**; never commit real credentials.
- **`auth/login.json`** (if generated) is under `auth/` in `.gitignore`.

---

## License

MIT — see [`LICENSE`](LICENSE).
