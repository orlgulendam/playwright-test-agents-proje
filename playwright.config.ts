import { defineConfig, devices } from '@playwright/test';

/**
 * Kampüs Kitapçısı test ayarları.
 * https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  /* 4) Kırık bir test 30 sn yerine 10 sn sonra düşsün: canlı demoda Healer'ın ilk çalıştırması hızlanır */
  timeout: 10_000,

  use: {
    /* 1) Testlerde page.goto('/') yazınca bu adrese gidilir */
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },

  /* 2) Yalnızca Chromium: ajanlar da bu tarayıcıyı kullanacak, testler 3 kat hızlı biter */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* 3) Testler başlamadan önce Kampüs Kitapçısı sunucusunu kendiliğinden başlat */
  webServer: {
    command: 'node app/server.mjs',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
});
