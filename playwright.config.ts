import { defineConfig, devices } from '@playwright/test';
import { baseURL, env } from './src/core/environment';
export default defineConfig({
  testDir: './tests', fullyParallel: true, forbidOnly: !!process.env.CI,
  workers: env.WORKERS, retries: env.RETRIES, timeout: 45000,
  expect: { timeout: 10000 },
  reporter: [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'test-results/junit.xml' }], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL, screenshot: 'only-on-failure', video: 'retain-on-failure', trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', testMatch: '**/ui/**/*.spec.ts', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testMatch: '**/ui/**/*.spec.ts', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testMatch: '**/ui/**/*.spec.ts', use: { ...devices['Desktop Safari'] } },
    { name: 'api', testMatch: '**/api/**/*.spec.ts' },
  ],
});
