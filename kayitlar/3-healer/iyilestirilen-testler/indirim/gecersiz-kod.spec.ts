// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('İndirim kodu', () => {
  test('Geçersiz kod toplamı değiştirmez', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // 3. "Algoritmalar" kitabını sepete ekle
    await page.getByRole('button', { name: 'Algoritmalar sepete ekle' }).click();
    await expect(page.locator('#urunler').getByText('400 TL')).toBeVisible();
    // 4. "İndirim kodu" alanına INDIRIM50 yaz ve "Kodu uygula" düğmesine tıkla
    await page.getByRole('textbox', { name: 'İndirim kodu' }).fill('INDIRIM50');
    await page.getByRole('button', { name: 'Kodu uygula' }).click();
    await expect(page.getByText('Geçersiz kod.')).toBeVisible();
    await expect(page.locator('#urunler').getByText('400 TL')).toBeVisible();
  });
});
