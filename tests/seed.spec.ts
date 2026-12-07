// Seed (tohum) test: üç ajanın da başlangıç noktası.
// Ajanlar bu testi çalıştırıp hazır bir tarayıcı sayfası (page) alır
// ve yeni testleri bu dosyanın kalıbında yazar.
import { test, expect } from '@playwright/test';

test('seed', async ({ page }) => {
  // Ana sayfayı aç (baseURL sayesinde '/' = http://localhost:3000/)
  await page.goto('/');
  // Sayfanın gerçekten açıldığını doğrula: başlık görünüyor mu?
  await expect(page.getByRole('heading', { name: 'Kampüs Kitapçısı' })).toBeVisible();
});
