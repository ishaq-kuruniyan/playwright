// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  reporter: 'html',
  retries: 2,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  use:{
    screenshot:"on-first-failure",
    video:"retain-on-failure",
    trace:"retain-on-failure",
    permissions:['notifications','camera','geolocation','microphone'],
    ignoreHTTPSErrors: true,
    // geolocation: {lattitude:9.931233,longitutde:76.267303}

  },
  projects: [
    {

      name: 'chromeproject',
      use: {
        viewport: {
          width: 900,
          height: 500
        },
        browserName: 'chromium',
        headless: false,
        timeout: 50000,
        expect: {
          timeout: 60000
        }

      },
    },
    {
      name: 'webkitproject',
      use: {
        ...devices["iPhone 15 Pro Max"],
        browserName: 'webkit',
        headless: false,
        timeout: 50000,
        expect: {
          timeout: 60000
        }

      },

    },
    {
      name: 'firefoxproject',
      use: {
        browserName: 'firefox',
        headless: false,
        timeout: 50000,
        expect: {
          timeout: 60000
        }

      },
    }

  ]

});

