# Aşama 3 kayıtları: Planner ajanı

**Sonuç:** Planner, Kampüs Kitapçısı'nı 40 araç çağrısıyla (yaklaşık 2 dakika) gezdi ve 5 bölüm, 13 senaryoluk bir test planı yazdı (`specs/kitapci-plan.md`). Keşif sırasında uygulamada 2 olası hata buldu.

## Bu klasörde ne var

| Dosya | İçerik | Sunumda nerede |
|---|---|---|
| `planner-kaydi.mp4` | Ajanın her adımı, altında gerekçesiyle (39 kare, ~2 dk) | Canlı demo yedeği |
| `ekran/` | Önemli anların ekran görüntüleri (giriş, hatalı giriş, mağaza, 2 hata, sipariş) | Slaytlar |
| `transkript.md` | 40 araç çağrısının tamamı: gerekçe, girdi, MCP sunucusunun yanıtı | "Kaputun altı" slaytı, ekler |
| `arac-cagrilari.jsonl` | Aynı kaydın makine tarafından okunabilir hali (süreler dahil) | Ölçümler |
| `00-araclar.json` | MCP sunucusunun sunduğu araçların tam listesi ve şemaları | Ekler |
| `kitapci-plan.md` | Planner'ın çıktısı (aynı dosya `specs/` içinde de var) | Bulgular |

## Sayılarla

| Araç | Çağrı sayısı |
|---|---|
| browser_snapshot (sayfayı okuma) | 17 |
| browser_click | 10 |
| browser_type | 10 |
| planner_save_plan | 2 (ilk kayıtta başlık numaraları çift çıktı, düzeltip yeniden kaydetti) |
| planner_setup_page | 1 |

Çağrıların yarısına yakını "algılama" (snapshot), yarısı "eylem" (tıklama, yazma): Aşama 1'deki algıla-düşün-eylem döngüsü sayılarda da görünüyor.

## Planner'ın bulduğu olası hatalar

1. **İndirim geri alınmıyor:** OGRENCI10 uygulandıktan sonra geçersiz bir kod girilince "Geçersiz kod." yazıyor ama toplam indirimli kalıyor (`ekran/05-gecersiz-kod-indirim-kaliyor.png`).
2. **Eski uyarı kalıyor:** Boş sepetle sipariş denendikten sonra kitap eklense de "Sepetiniz boş." yazısı ekranda kalıyor (`ekran/04-eski-mesaj-kaliyor.png`).

Bir de iyileştirme önerisi: sonuç vermeyen aramada "sonuç bulunamadı" mesajı yok.

## Nasıl kaydedildi

- Ajan tanımı (`.github/agents/playwright-test-planner.agent.md`) ve MCP sunucusu (`npx playwright run-test-mcp-server`) VS Code'dakiyle aynı. Ajanın "beyni" olarak Copilot yerine Claude çalıştı; tanım dosyası modelden bağımsız.
- Araç çağrıları bir kayıt köprüsünden geçirildi; her çağrı gerekçesi ve yanıtıyla dosyaya yazıldı.
- Video, ajanın ürettiği Playwright kodlarının aynı sırayla tekrar oynatılmasıyla oluşturuldu: tarayıcıdaki her kare ajanın gerçekten yaptığı eylemin sonucu.
