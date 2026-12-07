// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sipariş', () => {
  test('İndirimli sipariş başarıyla tamamlanır', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // 3. "Algoritmalar" ve "Web Testinin Temelleri" kitaplarını sepete ekle, OGRENCI10 kodunu uygula
    await page.getByRole('button', { name: 'Algoritmalar sepete ekle' }).click();
    await page.getByRole('button', { name: 'Web Testinin Temelleri sepete' }).click();
    await page.getByRole('textbox', { name: 'İndirim kodu' }).fill('OGRENCI10');
    await page.getByRole('button', { name: 'Kodu uygula' }).click();
    await expect(page.getByText('585 TL')).toBeVisible();
    // 4. "Siparişi tamamla" düğmesine tıkla
    await page.getByRole('button', { name: 'Siparişi tamamla' }).click();
    await expect(page.getByText('Siparişiniz alındı! Ödenecek')).toBeVisible();
  });
});
