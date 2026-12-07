// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sepet', () => {
  test('Farklı kitaplar eklenince toplam doğru hesaplanır', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // 3. "Algoritmalar sepete ekle" düğmesine tıkla
    await page.getByRole('button', { name: 'Algoritmalar sepete ekle' }).click();
    await expect(page.getByText('Algoritmalar ×')).toBeVisible();
    await expect(page.locator('#urunler').getByText('400 TL')).toBeVisible();
    // 4. "Web Testinin Temelleri sepete ekle" düğmesine tıkla
    await page.getByRole('button', { name: 'Web Testinin Temelleri sepete' }).click();
    await expect(page.getByText('Web Testinin Temelleri ×')).toBeVisible();
    await expect(page.getByText('650 TL')).toBeVisible();
  });
});
