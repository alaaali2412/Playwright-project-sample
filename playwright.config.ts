import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * Playwright configuration for the E2E suite.
 *
 * Design choices:
 * - Serial execution (`fullyParallel: false`, `workers: 1`) keeps shared state
 *   (e.g. saved storage state) predictable; increase workers only if tests are isolated.
 * - `baseURL` supports relative `page.goto('/path')` when `PLAYWRIGHT_BASE_URL` matches your app origin.
 * - `trace` / `screenshot` tuned for CI: artifacts on failure, not on every step.
 *
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /** Per-test timeout (ms). Increase only if your SUT is consistently slow. */
  timeout: 180_000,
  expect: {
    timeout: 30_000,
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['html'],
    ['allure-playwright'],
  ],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'https://example.com',
    trace: 'retain-on-failure',
    headless: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    locale: process.env.LOCALE || 'en',
    viewport: { width: 1920, height: 1080 },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 }, deviceScaleFactor: undefined },
    }
  ],
});
