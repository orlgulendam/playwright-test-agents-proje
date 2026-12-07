// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Giriş', () => {
  test('Doğru bilgilerle giriş', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // Mağaza bölümünde 6 kitap listelenir
    await expect(page.getByRole('button', { name: /sepete ekle/ })).toHaveCount(6);
  });
});
