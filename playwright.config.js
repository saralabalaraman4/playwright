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
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
       /*sarala -begin modified reporter for allure report*/

  //reporter: 'html', // commented for allure report 
  reporter: [
              ['html'],
              ['allure-playwright',{resultsDir:'Allure_results'}]
            ],

         /*sarala -end modified reporter for allure report*/


  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
     /*sarala -begin added for basic authentication to add header for both web and api(2.2,1.4) 
     
    httpCredentials:
    {
      username:"admin",
    password:"admin"
      }
   sarala -end added for basic authentication to add header */
        /*sarala -begin added for web storage state auth-2.1.2
           storageState: 'state.json',

        sarala -end added for web storage state auth-2.1.2*/
        /*sarala begin -local browser */
       // channel:'chrome',
   
                /*sarala end -local browser */

  },

  /* Configure projects for major browsers */
  projects: [
          /* sarala added dependency as a part of -UI_Storagestate_Setupfile.spec.js-begin
          {
            name: 'UI_storagestate_setup',
            testMatch: 'UI_Storagestate_Setupfile.js'
    },
          /* sarala added dependency as a part of -UI_Storagestate_Setupfile.spec.js-begin*/

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
      /* sarala added dependency as a part of -UI_Storagestate_Setupfile2.spec.js-begin
        storageState:'UI_Storagestate_setupfile.json'
               /*sarala added dependency as a part of -UI_Storagestate_Setupfile2.spec.js-end*/
                /*sarala begin -local browser */
       //channel:'chrome',
                /*sarala end -local browser */

       },

      /* sarala added dependency as a part of -UI_Storagestate_Setupfile.spec.js-begin
dependencies:['UI_storagestate_setup']
       /*sarala added dependency as a part of -UI_Storagestate_Setupfile.spec.js-end*/    
       
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

