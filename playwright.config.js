import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for AI Campus Opportunity Agent (Campus Pilot)
 * Configured for Chromium browser testing with local Vite dev server integration.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 45000,
  fullyParallel: false, // Run systematically to avoid race conditions on Vite dev server
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1, // Single worker ensures clean sequential UI state navigation
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'playwright-report/test-results.json' }]
  ],
  use: {
    baseURL: 'http://127.0.0.1:5174',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 15000,
  },
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 800 }
      },
    },
  ],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5174',
    url: 'http://127.0.0.1:5174',
    reuseExistingServer: true,
    timeout: 60 * 1000,
  },
});
