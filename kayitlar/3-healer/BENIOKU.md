# Aşama 5 kayıtları: Healer ajanı

**Sonuç:** Uygulamanın arayüz yazıları değiştirildiğinde 14 testten 13'ü kırıldı. Healer kök nedeni (değişen düğme ve alan adları) tek bir testte buldu, 13 dosyayı düzeltti ve 12 testi yeşile döndürdü. Kalan 2 testte "test doğru, uygulama hatalı" kararını verdi ve bu testleri silmek ya da beklentisini değiştirmek yerine `test.fixme` ile işaretleyip hatayı açıkladı. Son durum: **12 geçti, 2 atlandı, 0 başarısız.** Toplam 15 MCP araç çağrısı + 2 dosya düzenlemesi, yaklaşık 5,5 dakika (çoğu ilk çalıştırmadaki 30 saniyelik zaman aşımları).

## Bu klasörde ne var

| Dosya | İçerik | Sunumda nerede |
|---|---|---|
| `healer-kaydi.mp4` | 12 adımlık anlatımlı video: kırılma, teşhis, onarım, uygulama hatası kararı | Canlı demo yedeği |
| `ekran/001_c.png … 012_c.png` | Videonun kareleri (slayta tek tek konabilir) | Healer slaytı |
| `ekran/test-raporu.png` | Playwright HTML raporu: 12 geçti, 2 atlandı | Bulgular slaytı |
| `duzeltme-1-secici.diff` | Seçici onarımı: 13 dosyadaki değişiklik | "Önce / sonra" kodu |
| `duzeltme-2-fixme.diff` | Uygulama hatası kararı: 2 dosyadaki `test.fixme` ve açıklamalar | Bulgular slaytı |
| `iyilestirilen-testler/` | Healer'dan sonraki test dosyaları ("bozuk" arayüze göre) | Ek |
| `test-sonuclari.txt`, `test-raporu.zip` | Son çalıştırmanın çıktısı ve HTML rapor | Ölçümler |
| `transkript.md`, `arac-cagrilari.jsonl` | Tüm araç çağrıları, ajanın her adımdaki gerekçesi | "Kaputun altı" |

## Senaryo 1: Arayüz değişti, testler kırıldı (seçici onarımı)

Uygulama `node app/server.mjs --bozuk` ile başlatıldı. Bu modda mantık aynı kalıyor, yalnızca iki yazı değişiyor:

| Önce | Sonra |
|---|---|
| "Giriş" düğmesi | "Oturum aç" |
| "E-posta" alanı | "Okul e-postası" |

Healer'ın adımları (ajan tanımındaki iş akışıyla birebir):

1. `test_run`: 13 test kırmızı. Hepsi aynı satırda takılıyor: `getByRole('button', { name: 'Giriş' })` bulunamıyor.
2. `test_debug`: tek bir testi hata ayıklama modunda açtı; test hata anında durdu.
3. `browser_snapshot`: sayfanın erişilebilirlik ağacında `button "Oturum aç"` olduğunu gördü. Kök neden: düğmenin adı değişmiş.
4. `browser_generate_locator`: yeni seçicileri tahmin etmek yerine Playwright'a ürettirdi.
5. `edit`: aynı düzeltmeyi 13 dosyaya uyguladı.
6. `test_run`: 12 test yeşil.

**Dikkat çeken bulgu:** Eski `E-posta` seçicisi kırılmamıştı, çünkü Playwright ad eşleştirmesini varsayılan olarak büyük/küçük harf duyarsız ve kısmi yapıyor ("Okul e-postası" içinde "e-posta" geçiyor). Healer bunun şans eseri çalıştığını fark etti ve onu da tam adla güncelledi.

## Senaryo 2: Test doğru, uygulama hatalı (`test.fixme` kararı)

Kalan 2 testin hatası farklıydı: seçici değil, değer uyuşmazlığı.

| Test | Beklenen | Gerçekleşen | Healer'ın kanıtı |
|---|---|---|---|
| İndirimden sonra geçersiz kod | Toplam 400 TL'ye dönmeli | "Geçersiz kod." yazıyor ama toplam 360 TL kalıyor | Konsolda hata yok; DOM'da sepet = 1 kitap (400 TL), toplam = 360 TL |
| Boş sepet uyarısı | Ürün eklenince uyarı kaybolmalı | Sepette ürün varken "Sepetiniz boş." duruyor | Erişilebilirlik ağacında sepet dolu, uyarı görünür |

Healer bu iki testte beklentiyi değiştirseydi test "geçerdi" ama hata gizlenmiş olurdu. Ajan tanımındaki kurala uydu: *"Test doğruysa test.fixme ile işaretle ve hatalı adımın önüne ne olduğunu açıklayan bir yorum yaz."* Bu, uzman sistemlerdeki **teşhis** davranışına karşılık gelir: belirtiye (kırmızı test) bakıp birden fazla olası nedeni (seçici, zamanlama, veri, uygulama hatası) kanıtla eliyor.

## Nasıl kaydedildi

Ajan tanımı (`.github/agents/playwright-test-healer.agent.md`) ve MCP sunucusu VS Code'dakiyle aynı; ajanın "beyni" olarak Copilot yerine Claude çalıştı. Kayıtta 3 araç çağrısı şema hatası veriyor (ör. `browser_generate_locator` için `ref` yerine `target` gerekiyormuş); ajan hata mesajını okuyup bir sonraki çağrıda düzeltti. Bunlar silinmedi, çünkü ajanın hatadan toparlanmasını gösteriyor. Videodaki tarayıcı kareleri, aynı adımların yeniden oynatılmasıyla alındı; terminal kareleri araç çıktılarının özetidir.

## Projedeki `tests/` klasörü neden değişmedi

Healer'ın düzelttiği testler "bozuk" arayüze ("Oturum aç") göre yazıldı; normal modda çalışan uygulamada bu sefer onlar kırılır. Bu yüzden projenin `tests/` klasörü Generator'ın ürettiği hâliyle bırakıldı, Healer'ın çıktısı `iyilestirilen-testler/` altında. Böylece canlı demoda aynı gösteriyi baştan yapabilirsin: uygulamayı `--bozuk` ile başlat, testleri çalıştır (13 kırmızı), Healer'ı çağır.
