# Kampüs Kitapçısı Test Planı

## Application Overview

Kampüs Kitapçısı, öğrencilerin giriş yapıp kitap arayabildiği, sepete ekleyebildiği, indirim kodu uygulayıp sipariş verebildiği tek sayfalık bir web uygulamasıdır. Uygulamada 6 kitap vardır: Yapay Zekaya Giriş (320 TL), Web Testinin Temelleri (250 TL), Python ile Otomasyon (280 TL), Algoritmalar (400 TL), Veri Bilimi El Kitabı (360 TL), Tarayıcılar Nasıl Çalışır (210 TL). Geçerli indirim kodu OGRENCI10'dur (%10). Her senaryo yeni ve boş bir oturumla başlar. Keşif sırasında iki olası hata gözlendi: (1) indirim uygulandıktan sonra geçersiz kod girilince "Geçersiz kod." mesajı çıktığı halde indirim kalkmıyor; (2) boş sepetle sipariş denendikten sonra sepete ürün eklense de "Sepetiniz boş." mesajı ekranda kalıyor. Ayrıca sonuç vermeyen aramada kullanıcıya "sonuç bulunamadı" gibi bir mesaj gösterilmiyor.

## Test Scenarios

### 1. Giriş

**Seed:** `tests/seed.spec.ts`

#### 1.1. Doğru bilgilerle giriş

**File:** `tests/giris/dogru-bilgilerle-giris.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir

#### 1.2. Hatalı şifre ile giriş

**File:** `tests/giris/hatali-sifre.spec.ts`

**Steps:**
  1. Ana sayfayı aç
    - expect: Giriş formu görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına yanlis123 yaz ve "Giriş" düğmesine tıkla
    - expect: Uyarı (alert) alanında "E-posta veya şifre hatalı." yazar
    - expect: Giriş formu ekranda kalır
    - expect: "Mağaza" bölümü görünmez

### 2. Kitap arama

**Seed:** `tests/seed.spec.ts`

#### 2.1. Küçük harfle arama sonucu filtreler

**File:** `tests/arama/kucuk-harfle-arama.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Kitap ara" kutusuna python yaz
    - expect: Yalnızca "Python ile Otomasyon" kitabı listelenir (arama büyük/küçük harfe duyarsızdır)

#### 2.2. Sonuç vermeyen arama ve aramayı temizleme

**File:** `tests/arama/sonucsuz-arama.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Kitap ara" kutusuna olmayan kitap yaz
    - expect: Hiçbir kitap listelenmez
  4. "Kitap ara" kutusunu temizle
    - expect: 6 kitabın tamamı yeniden listelenir

### 3. Sepet

**Seed:** `tests/seed.spec.ts`

#### 3.1. Farklı kitaplar eklenince toplam doğru hesaplanır

**File:** `tests/sepet/toplam-hesaplama.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar sepete ekle" düğmesine tıkla
    - expect: Sepette "Algoritmalar × 1" satırı görünür
    - expect: Toplam 400 TL olur
  4. "Web Testinin Temelleri sepete ekle" düğmesine tıkla
    - expect: Sepette "Web Testinin Temelleri × 1" satırı eklenir
    - expect: Toplam 650 TL olur

#### 3.2. Aynı kitap iki kez eklenince adet artar

**File:** `tests/sepet/ayni-kitap-iki-kez.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar sepete ekle" düğmesine iki kez tıkla
    - expect: Sepette tek satır olarak "Algoritmalar × 2" görünür
    - expect: Toplam 800 TL olur

### 4. İndirim kodu

**Seed:** `tests/seed.spec.ts`

#### 4.1. Geçerli kod %10 indirim uygular

**File:** `tests/indirim/gecerli-kod.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar" ve "Web Testinin Temelleri" kitaplarını sepete ekle
    - expect: Toplam 650 TL olur
  4. "İndirim kodu" alanına OGRENCI10 yaz ve "Kodu uygula" düğmesine tıkla
    - expect: "%10 öğrenci indirimi uygulandı." mesajı görünür
    - expect: Toplam 585 TL olur

#### 4.2. Kod küçük harfle yazılsa da kabul edilir

**File:** `tests/indirim/kucuk-harfli-kod.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar" kitabını sepete ekle
    - expect: Toplam 400 TL olur
  4. "İndirim kodu" alanına ogrenci10 yaz ve "Kodu uygula" düğmesine tıkla
    - expect: "%10 öğrenci indirimi uygulandı." mesajı görünür
    - expect: Toplam 360 TL olur

#### 4.3. Geçersiz kod toplamı değiştirmez

**File:** `tests/indirim/gecersiz-kod.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar" kitabını sepete ekle
    - expect: Toplam 400 TL olur
  4. "İndirim kodu" alanına INDIRIM50 yaz ve "Kodu uygula" düğmesine tıkla
    - expect: "Geçersiz kod." mesajı görünür
    - expect: Toplam 400 TL olarak kalır

#### 4.4. İndirimden sonra geçersiz kod girilince indirim kalkmalı (olası hata)

**File:** `tests/indirim/indirimden-sonra-gecersiz-kod.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar" kitabını sepete ekle, OGRENCI10 kodunu uygula
    - expect: Toplam 360 TL olur
  4. "İndirim kodu" alanına YANLIS yaz ve "Kodu uygula" düğmesine tıkla
    - expect: "Geçersiz kod." mesajı görünür
    - expect: Toplam indirimsiz tutara, 400 TL'ye döner (keşifte toplam indirimli kaldı: olası hata)

### 5. Sipariş

**Seed:** `tests/seed.spec.ts`

#### 5.1. Boş sepetle sipariş verilemez

**File:** `tests/siparis/bos-sepet.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. Sepete hiçbir şey eklemeden "Siparişi tamamla" düğmesine tıkla
    - expect: "Sepetiniz boş." mesajı görünür

#### 5.2. İndirimli sipariş başarıyla tamamlanır

**File:** `tests/siparis/basarili-siparis.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. "Algoritmalar" ve "Web Testinin Temelleri" kitaplarını sepete ekle, OGRENCI10 kodunu uygula
    - expect: Toplam 585 TL olur
  4. "Siparişi tamamla" düğmesine tıkla
    - expect: "Siparişiniz alındı! Ödenecek tutar: 585 TL" mesajı görünür

#### 5.3. Boş sepet uyarısı ürün eklenince kaybolmalı (olası hata)

**File:** `tests/siparis/bos-sepet-mesaji-kalmamali.spec.ts`

**Steps:**
  1. Ana sayfayı aç (http://localhost:3000)
    - expect: "Giriş yap" başlığı, "E-posta" ve "Şifre" alanları ile "Giriş" düğmesi görünür
  2. "E-posta" alanına ogrenci@kampus.edu, "Şifre" alanına playwright123 yaz ve "Giriş" düğmesine tıkla
    - expect: Üst bilgide "Hoş geldin, öğrenci!" yazar
    - expect: "Mağaza" bölümünde 6 kitap listelenir
  3. Sepet boşken "Siparişi tamamla" düğmesine tıkla
    - expect: "Sepetiniz boş." mesajı görünür
  4. "Algoritmalar" kitabını sepete ekle
    - expect: Sepette "Algoritmalar × 1" görünür
    - expect: "Sepetiniz boş." mesajı artık görünmez (keşifte mesaj ekranda kaldı: olası hata)
