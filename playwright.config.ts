import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://cashflow-console-stg-01.foodics.dev',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
    headless: true,
    screenshot: 'only-on-failure',
    locale: process.env.LOCALE || 'en',
  },

  /* Configure projects for major browsers */
  projects: [
     {
      name: 'setup',
      testMatch: 'tests/setup/auth.setup.ts'
    },
    {
      name: 'login_en_chromium',
      use: {
        ...devices['Desktop Chrome'],
        locale: 'en',
      },
      testMatch: ['tests/Login.spec.ts', 'tests/Settings.spec.ts']
    },
    {
      name: 'login_ar_chromium',
      use: {
        ...devices['Desktop Chrome'],
        locale: 'ar',
      },
      testMatch: ['tests/Login.spec.ts', 'tests/Settings.spec.ts']


    },
   
    {
      name: 'en_chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'auth/login.json'   // <-- LOAD TOKEN HERE
      },
      dependencies: ['setup'],
      testMatch: ['tests/ApprovalRules.spec.ts']
    },
    {
      name: 'ar_chromium',
      use: {
        ...devices['Desktop Chrome'],
        locale: 'ar',
        storageState: 'auth/login.json'   // <-- LOAD TOKEN HERE
      },
      dependencies: ['setup'],
      testMatch: ['tests/ApprovalRules.spec.ts']
    },
  ],


});
