// Demo uygulamayı http://localhost:3000 adresinde sunan küçük sunucu
import http from "node:http";
import { readFile } from "node:fs/promises";

const PORT = Number(process.env.PORT ?? 3000);
const html = new URL("./index.html", import.meta.url);

http.createServer(async (req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  let sayfa = await readFile(html, "utf8");
  // --bozuk: arayüz metinleri değişmiş bir "yeni sürüm" sunar -> testler kırılır, Healer ajanı onarır
  if (process.env.BOZUK || process.argv.includes("--bozuk")) {
    sayfa = sayfa.replace('<button type="submit">Giriş</button>', '<button type="submit">Oturum aç</button>')
                 .replace("E-posta <input", "Okul e-postası <input");
  }
  res.end(sayfa);
}).listen(PORT, () => console.log(`Kampüs Kitapçısı: http://localhost:${PORT}`));
