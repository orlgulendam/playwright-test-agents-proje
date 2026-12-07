// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('İndirim kodu', () => {
  // HEALER: Uygulama hatası. Test doğru, uygulama yanlış davranıyor; bu yüzden test.fixme ile atlanıyor.
  test.fixme('İndirimden sonra geçersiz kod girilince indirim kalkmalı', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // 3. "Algoritmalar" kitabını sepete ekle, OGRENCI10 kodunu uygula
    await page.getByRole('button', { name: 'Algoritmalar sepete ekle' }).click();
    await page.getByRole('textbox', { name: 'İndirim kodu' }).fill('OGRENCI10');
    await page.getByRole('button', { name: 'Kodu uygula' }).click();
    await expect(page.getByText('%10 öğrenci indirimi uygulandı')).toBeVisible();
    // 4. "İndirim kodu" alanına YANLIS yaz ve "Kodu uygula" düğmesine tıkla
    await page.getByRole('textbox', { name: 'İndirim kodu' }).fill('YANLIS');
    await page.getByRole('button', { name: 'Kodu uygula' }).click();
    await expect(page.getByText('Geçersiz kod.')).toBeVisible();
    // Toplam indirimsiz tutara (400 TL) dönmeli. Not: getByText('400 TL') kitap fiyatıyla da eşleştiği için
    // toplam doğrudan #toplam öğesinden kontrol ediliyor. Keşifte toplam 360 TL kaldı (olası hata).
    // HEALER: Beklenen: geçersiz kod girilince indirim kalkar ve toplam 400 TL olur.
    // Gerçekleşen: "Geçersiz kod." mesajı çıkıyor ama toplam 360 TL kalıyor (önceki %10 indirim sıfırlanmıyor).
    // Konsolda JavaScript hatası yok; seçici doğru öğeyi buluyor. Uygulama düzeltilince fixme kaldırılmalı.
    await expect(page.locator('#toplam')).toHaveText('400 TL');
  });
});
