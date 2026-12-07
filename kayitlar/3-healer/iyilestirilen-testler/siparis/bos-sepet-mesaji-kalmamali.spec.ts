// spec: specs/kitapci-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sipariş', () => {
  // HEALER: Uygulama hatası. Test doğru, uygulama yanlış davranıyor; bu yüzden test.fixme ile atlanıyor.
  test.fixme('Boş sepet uyarısı ürün eklenince kaybolmalı', async ({ page }) => {
    // 1. Ana sayfayı aç (http://localhost:3000)
    await page.goto('http://localhost:3000/');
    await expect(page.getByRole('heading', { name: 'Giriş yap' })).toBeVisible();
    // 2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    await page.getByRole('textbox', { name: 'Okul e-postası' }).fill('ogrenci@kampus.edu');
    await page.getByRole('textbox', { name: 'Şifre' }).fill('playwright123');
    await page.getByRole('button', { name: 'Oturum aç' }).click();
    await expect(page.getByText('Hoş geldin, öğrenci!')).toBeVisible();
    // 3. Sepet boşken "Siparişi tamamla" düğmesine tıkla
    await page.getByRole('button', { name: 'Siparişi tamamla' }).click();
    await expect(page.getByText('Sepetiniz boş')).toBeVisible();
    // 4. "Algoritmalar" kitabını sepete ekle
    await page.getByRole('button', { name: 'Algoritmalar sepete ekle' }).click();
    await expect(page.getByText('Algoritmalar ×')).toBeVisible();
    // "Sepetiniz boş." mesajı artık görünmemeli (keşifte ekranda kaldı)
    // HEALER: Beklenen: sepete ürün eklenince "Sepetiniz boş." uyarısı kaybolur.
    // Gerçekleşen: sepette 1 ürün varken (toplam 400 TL) #siparis-mesaj öğesinde "Sepetiniz boş." yazmaya devam ediyor.
    // Uyarı sepet değişince temizlenmiyor. Uygulama düzeltilince fixme kaldırılmalı.
    await expect(page.getByText('Sepetiniz boş.')).toBeHidden();
  });
});
