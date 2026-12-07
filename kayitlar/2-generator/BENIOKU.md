# Aşama 4 kayıtları: Generator ajanı

**Sonuç:** Generator, Planner'ın 13 senaryosunun her biri için ayrı bir test dosyası yazdı (244 araç çağrısı, yaklaşık 1,5 dakika). Testler çalıştırıldığında 14 testten 12'si geçti (seed dahil). Kalan 2 test, Planner'ın bulduğu iki gerçek hata yüzünden kırmızı; bu beklenen sonuç.

## Bu klasörde ne var

| Dosya | İçerik | Sunumda nerede |
|---|---|---|
| `generator-kaydi.mp4` | Senaryo 5.2'nin (indirimli sipariş) üretilişi: her adım, ajanın amacı ve ürettiği Playwright kodu | Canlı demo yedeği |
| `ekran/test-raporu.png` | Playwright HTML raporu: 12 geçti, 2 kaldı | Bulgular slaytı |
| `uretilen-testler/` | Üretilen 13 test dosyası (aynıları projenin `tests/` klasöründe) | Örnek kod slaytı |
| `test-sonuclari.txt` | `npx playwright test` çıktısı | Ölçümler |
| `test-raporu.zip` | HTML raporun tamamı (açmak için zip'i çıkar, `index.html`'i aç) | Ek |
| `transkript.md`, `arac-cagrilari.jsonl` | 244 araç çağrısının tamamı | "Kaputun altı" |

## Generator'ın döngüsü (her senaryo için)

1. `generator_setup_page`: planın o senaryosunu alır, seed testi çalıştırıp hazır sayfayı açar.
2. Planın her adımını tarayıcıda **gerçekten uygular** (`browser_click`, `browser_type`) ve beklenen sonucu doğrular (`browser_verify_text_visible`, `browser_verify_element_visible`).
3. `generator_read_log`: tarayıcıda çalışmış adımların günlüğünü ve "en iyi uygulama" kurallarını okur.
4. `generator_write_test`: günlükteki seçicilerle tek testlik dosyayı yazar.

## Sayılarla

| Araç | Çağrı |
|---|---|
| browser_snapshot (sayfayı okuma) | 71 |
| browser_verify_* (doğrulama) | 52 |
| browser_type + browser_click (eylem) | 69 |
| browser_navigate | 13 |
| generator_setup_page / read_log / write_test | 13'er |

## Sonuçlar

| Durum | Test sayısı |
|---|---|
| Geçti | 12 (seed dahil) |
| Kaldı: indirimden sonra geçersiz kod (gerçek hata) | 1 |
| Kaldı: boş sepet uyarısı kalıyor (gerçek hata) | 1 |

## Dikkat çeken bulgu: belirsiz doğrulamalar

Generator "Toplam 400 TL olur" gibi adımları doğrularken sayfada "400 TL" yazan **ilk** öğeyi seçti. Bu bazen sepetin toplamı değil, Algoritmalar kitabının fiyatı oldu. Örneğin `indirim/kucuk-harfli-kod.spec.ts` içindeki "360 TL" doğrulaması aslında Veri Bilimi El Kitabı'nın fiyatını kontrol ediyor; toplam yanlış olsa da test geçerdi. Bu durumdaki dosyalar:

- `sepet/toplam-hesaplama.spec.ts` (400 TL)
- `indirim/kucuk-harfli-kod.spec.ts` (400 TL ve 360 TL)
- `indirim/gecersiz-kod.spec.ts` (400 TL, iki kez)

Senaryo 4.4'te ajan bu tuzağı fark etti ve toplamı doğrudan `#toplam` öğesinden kontrol etti. Ders: yapay zekânın ürettiği testler çalışsa bile bir insanın gözden geçirmesi gerekir.

## Nasıl kaydedildi

Ajan tanımı ve MCP sunucusu VS Code'dakiyle aynı; ajanın "beyni" olarak Copilot yerine Claude çalıştı. Video, ajanın ürettiği Playwright kodlarının aynı sırayla yeniden oynatılmasıyla oluşturuldu.
