# Playwright Test Agents ile Yapay Zekâ Destekli Test Otomasyonu

**Yapay Zeka ve Uzman Sistemler dersi projesi**
Öğrenci: Gülendam Oral · Danışman: İbrahim Türkoğlu · Aralık 2026

Bu depo, Playwright'ın **Test Agents** özelliğini (Planner, Generator ve Healer ajanları) küçük bir deney uygulaması üzerinde inceleyen projenin kodunu, test dosyalarını, kayıtlarını ve sunum materyallerini içerir.

## Projenin özeti

- **Planner** uygulamayı 40 araç çağrısıyla gezdi, 13 senaryoluk bir test planı yazdı ve uygulamaya bilerek eklenen iki hatanın ikisini de kendiliğinden buldu.
- **Generator** planı 244 araç çağrısıyla 13 test dosyasına çevirdi; 14 testten 12'si ilk çalıştırmada geçti (kalan ikisi uygulamadaki gerçek hataları yakalıyor).
- **Healer**, arayüzde iki metin değiştirildiğinde bozulan 13 testin 12'sini onardı; kalan 2 testte hatanın testte değil uygulamada olduğuna karar verip testleri `test.fixme` ile işaretledi. Son durum: 12 geçti, 2 atlandı, 0 başarısız.

## Klasör yapısı

| Klasör / dosya | İçerik |
| --- | --- |
| `app/` | "Kampüs Kitapçısı" deney uygulaması (normal ve bozuk sürüm) |
| `tests/` | Generator'ın ürettiği ve Healer'ın onardığı testler, `seed.spec.ts` |
| `specs/kitapci-plan.md` | Planner'ın yazdığı test planı |
| `.github/agents/`, `.vscode/mcp.json` | `npx playwright init-agents --loop=vscode` komutunun oluşturduğu ajan tanımları ve MCP ayarı |
| `kayitlar/` | Her ajan için video, transkript, araç çağrısı kaydı (`.jsonl`) ve ekran görüntüleri; `0-tanitim-videosu.mp4` üç aşamayı birlikte gösterir |
| `sunum/` | Poster, poster önizlemesi ve proje anlatım rehberi |

## Kurulum ve çalıştırma

Gereksinim: Node.js 18 veya üzeri.

```bash
npm install
npx playwright install chromium

# Testleri çalıştır (sunucu otomatik başlar)
npx playwright test

# Uygulamayı elle aç: http://localhost:3000
node app/server.mjs

# "Bozuk" sürüm: Healer denemesi için arayüz metinleri değişir
node app/server.mjs --bozuk
```

Deney uygulamasında giriş bilgileri: `ogrenci@kampus.edu` / `playwright123`, öğrenci indirimi kodu: `OGRENCI10`. Bunlar yalnızca demo amaçlı, uydurma bilgilerdir.

Ajanları VS Code'da kullanmak için depoyu açın; Copilot'un ajan menüsünde `playwright-test-planner`, `playwright-test-generator` ve `playwright-test-healer` görünür.

## Kayıtlar hakkında not

Playwright ajanları VS Code + GitHub Copilot için tasarlanmıştır. Bu projedeki kayıtlar alınırken ajan tanım dosyaları ve MCP sunucusu (`npx playwright run-test-mcp-server`) aynen kullanılmış, ancak ajanın dil modeli olarak **Claude** (Anthropic) çalıştırılmıştır. Ajan ile MCP sunucusu arasına konan küçük bir kayıt programı her araç çağrısını gerekçesi, girdisi ve yanıtıyla birlikte `transkript.md` ve `arac-cagrilari.jsonl` dosyalarına yazmıştır.

Ajanlar tarayıcıyı ekransız (headless) modda kullandığı için videolar, ajanın ürettiği Playwright adımlarının aynı sırayla yeniden oynatılmasıyla oluşturulmuştur.

Proje hazırlanırken bir yapay zekâ asistanından (Claude) yardım alınmıştır.

## Kaynaklar

- Playwright Test Agents belgeleri: https://playwright.dev/docs/test-agents
- Model Context Protocol: https://modelcontextprotocol.io
- Russell, S. ve Norvig, P. *Artificial Intelligence: A Modern Approach*
