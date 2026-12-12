import { defineConfig, devices } from '@playwright/test'

/**
 * E2E + regressão visual. Mobile é o projeto principal (tráfego vem da bio do Instagram).
 * Snapshots são gerados com `npm run test:e2e -- --update-snapshots`.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // O WebKit no Windows às vezes derruba o contexto sob carga: 1 nova tentativa local
  retries: process.env.CI ? 2 : 1,
  workers: '50%',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' },
  },
  projects: [
    { name: 'mobile', use: { ...devices['iPhone 15 Pro'] } },
    { name: 'mobile-android', use: { ...devices['Pixel 7'] } },
    {
      name: 'tablet',
      use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, hasTouch: true },
    },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
