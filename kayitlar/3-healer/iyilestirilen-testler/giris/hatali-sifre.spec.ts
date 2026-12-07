// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Giriş', () => {
  test('Hatalı şifre ile giriş', async ({ page }) => {
    // 1. Ana sayfayı aç
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına yanlis123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('yanlis123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('E-posta veya şifre hatalı')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Oturum aç' })).toBeVisible();
    // Mağaza bölümü görünmez
    await expect(page.getByRole('region', { name: 'Mağaza' })).toBeHidden();
  });
});
