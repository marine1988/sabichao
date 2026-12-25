import { defineConfig } from '@playwright/test'

/**
 * Configuração só para a QA longa dos 14 jogos (qa/qa14.spec.ts): 14 jogos × 4 modos × 4 ecrãs.
 * Não entra na suite normal (`npx playwright test`) porque demora ~10–15 min;
 * corre-se à mão com: npx playwright test --config=playwright.qa.config.ts
 */
export default defineConfig({
  testDir: './qa',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  workers: Number(process.env.QA_WORKERS ?? 4),
  retries: 0,
  timeout: 60 * 60_000,
  expect: { timeout: 20_000 },
  reporter: [
    ['list'],
    ['json', { outputFile: 'docs/audit/jgp55/qa14-results.json' }],
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4173',
    locale: 'pt-PT',
    actionTimeout: 60_000,
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'python3 -m http.server 4173',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 20_000,
  },
})
