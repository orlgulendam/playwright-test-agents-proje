// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Kitap arama', () => {
  test('Sonuç vermeyen arama ve aramayı temizleme', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // 3. "Kitap ara" kutusuna olmayan kitap yaz
    await page.getByRole('searchbox', { name: 'Kitap ara' }).fill('olmayan kitap');
    // Hiçbir kitap listelenmez
    await expect(page.getByRole('article')).toHaveCount(0);
    // 4. "Kitap ara" kutusunu temizle
    await page.getByRole('searchbox', { name: 'Kitap ara' }).fill('');
    await expect(page.getByRole('heading', { name: 'Tarayıcılar Nasıl Çalışır' })).toBeVisible();
    // 6 kitabın tamamı listelenir
    await expect(page.getByRole('article')).toHaveCount(6);
  });
});
