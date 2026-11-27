import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // stop a stray test.only from reaching main
  retries: process.env.CI ? 1 : 0, // one retry on CI; a test that needs it is reported as "flaky"
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'] } },
    // The same tests on a phone-sized screen: the web app must work on mobile browsers too.
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
  // Builds the static web version of the Expo app and serves it before the tests start.
  webServer: {
    command: `npm run build:web && npx serve dist -l ${PORT} -s`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
