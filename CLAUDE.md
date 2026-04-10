# CLAUDE.md

Guidance for AI-assisted work in this repository.

## Commands

```bash
npm install
npx playwright install
npm run test              # headless
npm run test:headed
npm run test:ui
npm run report
```

## Environment

Copy `.env.example` to `.env`. Minimum:

- `APP_BASE_URL` — full URL of the login page
- `PLAYWRIGHT_BASE_URL` — same origin without `/login` (for Playwright `baseURL`)
- `LANGUAGE` — `en` or `ar` (see `src/locales/`)

## Architecture

- Tests import `test` from `src/pages/setup/setupTest.ts`.
- `PageObjectManager` lazily constructs page objects; add getters when you add pages.
- Page objects live under `src/pages/app/` in this sample (rename/reorganize as needed).

## Scope

This repo is intentionally **minimal**: `tests/Login.spec.ts` and the page objects it needs. Extend incrementally.
