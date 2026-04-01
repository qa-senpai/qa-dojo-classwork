import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve('.env') });

if (process.env.LEARNWEBDRIVERIO_PASSWORD === undefined) {
  throw Error(
    `Enviroment variable password = ${process.env.LEARNWEBDRIVERIO_PASSWORD}`,
  );
}

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  globalSetup: 'globalSetup.ts',
  globalTeardown: 'globalTeardown.ts',
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.BASEURL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'fakePlatziApi-tests',
      testDir: 'tests/api/fakePlatziApi',
      use: {
        baseURL: process.env.PLATZI_BASEURL || ' https://api.escuelajs.co/',
      },
    },
    {
      name: 'weatherApi-tests',
      testDir: 'tests/api/weatherApi',
      use: {
        baseURL: process.env.WEATHER_BASEURL || 'http://api.weatherapi.com/v1/',
      },
    },
    {
      name: 'learnwebdriverio-api',
      testDir: 'tests/api/learnwebdriverio',
      use: {
        baseURL:
          process.env.LEARNWEBDRIVERIO_BASEURL ||
          'https://conduit-api.learnwebdriverio.com/api',
      },
    },
  ],
});
