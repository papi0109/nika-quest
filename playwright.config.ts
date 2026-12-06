import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  use: {
    baseURL: process.env.NIKA_TEST_URL ?? 'http://127.0.0.1:4173/nika-quest/',
    launchOptions: process.env.NIKA_CHROMIUM ? {executablePath:process.env.NIKA_CHROMIUM} : undefined,
  },
  webServer: process.env.NIKA_TEST_URL ? undefined : {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173/nika-quest/',
    reuseExistingServer: !process.env.CI,
  },
})
