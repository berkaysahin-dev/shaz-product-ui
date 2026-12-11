<p align="center">
  <a href="README.md"><b>English</b></a> | <a href="README.tr.md"><b>Türkçe</b></a>
</p>

<div align="center">
  <h1>Vision Product UI Library v2.0</h1>
  <p><strong>Yüksek dönüşüm odaklı, ultra lüks Shopify Tema Uygulama Eklentisi ve Gömülü Yönetim Paneli paketi.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Shopify-OS%202.0-95BF47?style=for-the-badge&logo=shopify&logoColor=white" alt="Shopify OS 2.0" />
    <img src="https://img.shields.io/badge/Tasarım-Ultra%20Lüks-000000?style=for-the-badge" alt="Ultra Lüks Tasarım" />
    <img src="https://img.shields.io/badge/İkonlar-%25100%20Vektör%20SVG-6366f1?style=for-the-badge" alt="%100 Vektör SVG" />
    <img src="https://img.shields.io/badge/Admin-Polaris%20Paneli-008060?style=for-the-badge" alt="Polaris Yönetim Paneli" />
  </p>
</div>

<br/>

## Vision UI Nedir?

Vision UI, Shopify Online Store 2.0 temalarında dönüşüm oranlarını zirveye taşımak için özel olarak tasarlanmış harika bir **Shopify Tema Uygulama Eklentisidir (Theme App Extension)**. Mağaza sahiplerinin kod yazmasına veya mağazayı yavaşlatan ağır üçüncü taraf sayfa oluşturucularını kurmasına gerek kalmadan; 21 adet yüksek dönüşümlü etkileşimli vitrin bileşeni, çıkış niyetli indirim açılır pencereleri (exit-intent popups), yapışkan satın alma çubukları, paket çapraz satışları ve sosyal kanıt bildirimleri ekler.

---

## Temel Özellikler

- ** Shopify Tema Özelleştirici Entegrasyonu (Sağ Denetçi Paneli):** Shopify'ın sağ taraftaki ayar denetçisi kenar çubuğu için tam destek. Ana vurgu renklerini, köşe yuvarlama değerlerini, yapışkan çubukları ve çıkış niyeti pencerelerini doğrudan Shopify Tema Düzenleyicisi içinden yapılandırın.
- ** Çıkış Niyetli İndirim Penceresi Motoru (Exit-Intent Popup):** Masaüstü alıcıların imleci sayfanın üst kenarına doğru hareket ettirdiğini veya mobil alıcıların hızlıca yukarı kaydırdığını algılar; geri sayım sayacı, tek tıkla kopyalama ve kutlama konfetisi içeren yüksek dönüşümlü bir kupon modalı sunar.
- ** Birlikte Sıkça Alınanlar (Paket Çapraz Satış):** Otomatik Shopify AJAX Sepet (`/cart/add.js`) entegrasyonuna sahip çoklu ürün paketi kartı.
- ** Yapışkan Hızlı Satın Alma Çubuğu:** Ürün küçük resmi, fiyat, başlık ve anında ödeme düğmesi içeren yüzen çubuk (üst/alt).
- ** Yüzen Destek ve WhatsApp Widget'ı:** Sağ/sol alt köşede doğrudan müşteri hizmetleri tetikleyicisi.
- ** Sosyal Kanıt ve Satış Bildirimleri (Toast):** Mağaza güvenini artırmak için doğrulanmış sipariş etkinliği açılır pencereleri.
- ** %100 Vektör SVG İkonları:** Basit ve ucuz emojiler yerine her bileşen için özenle çizilmiş net vektör SVG ikonlar.
- ** Gömülü Polaris Yönetim Paneli:** Doğrudan Shopify Admin içinde (`/admin/apps/vision-ui`) çalışan, Shopify Polaris UI ile güçlendirilmiş yerleşik Express web sunucusu.
- ** Tam Yerelleştirme:** Yerel çoklu dil çeviri desteği (Türkçe ve İngilizce varsayılan şemalar).

---

## Dahil Edilen Bileşenler ve Modüller

### 1. Global App Embed Paketi (`vision_app_embed.liquid`)
- **Sağ Panel Ayarları:** Global marka rengi geçersiz kılmaları, kenarlık yarıçapı ön ayarları, özel CSS enjeksiyonu.
- **Yapışkan Satın Alma Çubuğu:** Canlı kaydırma algılamalı yüzen çubuk.
- **Satış Bildirimleri:** Otomatik kapanan doğrulanmış sipariş bildirimleri.
- **WhatsApp Desteği:** Yüzen iletişim ikonu.

### 2. Yüksek Dönüşümlü Vitrin Blokları (`blocks/*.liquid`)
1. **Çıkış Niyetli İndirim Penceresi:** Çıkış tetikleyicisi, indirim kuponu kopyalama, geri sayım sayacı, konfeti efektleri.
2. **Birlikte Sıkça Alınanlar:** Anında çoklu AJAX sepete ekleme özellikli ürün paketi anlaşması.
3. **Beden Tablosu Modalı:** Özelleştirilebilir beden kılavuzu tablosu ve görseli içeren açılır pencere.
4. **Canlı Ziyaretçi Sayacı:** Animasyonlu canlı nabız göstergesine sahip gerçek zamanlı ziyaretçi sayacı.
5. **Güven Rozetleri:** SVG ikonlu güvenli ödeme, hızlı kargo ve iade garantisi rozetleri.
6. **Ürün Avantajları:** İkon vurgulu kutularla özellik listesi.
7. **Teslimat Zaman Çizelgesi:** Görsel kargo ilerleme takipçisi (Sipariş Verildi -> Kargoya Verildi -> Teslim Edildi).
8. **Stok Göstergesi:** Düşük stok aciliyet uyarılarına sahip animasyonlu stok çubuğu.
9. **Öncesi / Sonrası Kaydırıcısı:** Sürükleyerek görsel karşılaştırma widget'ı.
10. **Etkileşimli Ürün Noktaları:** Görsel üzerinde gezinilebilir ipucu noktacıkları (hotspots).
11. **Değerlendirme Özeti:** Yıldız dağılımlı puan özeti kartı.
12. **Ürün Karşılaştırması:** Marka ve ürün karşılaştırma tablosu.
13. **Sonsuz Kayan Yazı:** Kesintisiz kayan duyuru metni şeridi.
14. **Hero Video Banner:** Duyarlı video arka plan bölümü.
15. **Yapışkan Geri Sayım Çubuğu:** Flaş indirimler için aciliyet zamanlayıcı çubuğu.
16. **Ücretsiz Kargo İlerleme Çubuğu:** Dinamik ücretsiz kargo eşiği ilerleme takipçisi.
17. **Kaydırma Animatörü:** Kaydırmayla tetiklenen öğe giriş animatörü.
18. **Premium Alt Bilgi:** Şık footer tasarım bloğu.
19. **Sıkça Sorulan Sorular (SSS):** Erişilebilir akordeon yapısına sahip özelleştirilebilir soru-cevap bloğu.
20. **Bento Kampanya Kartları:** 3D tilt efektli, rozetli ve butonlu modern bento avantaj kartları.

---

## Teknoloji Yığını ve Mimari

- **Eklenti Çatısı:** Shopify Theme App Extensions (Liquid, JSON Schema 2.0).
- **Stil Sistemi:** Modüler CSS3 Tasarım Tokenları, Glassmorphism, CSS Grid, Flexbox (`vision-ui.css`).
- **Motor Mantığı:** LocalStorage önbellekleme ve Shopify AJAX Sepet entegrasyonlu Vanilla JS v2.0 (`vision-ui.js`).
- **Yönetim Paneli:** Node.js, Express, Shopify Polaris UI CSS (`web/index.js`, `web/shopify.web.toml`).

---

## Kurulum ve Dağıtım

1. **Depoyu klonlayın:**
   ```bash
   git clone https://github.com/berkaysahin-dev/vision-product-ui.git
   cd vision-product-ui
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Geliştirme Sunucusunu Çalıştırın:**
   ```bash
   npm run dev
   ```

4. **Eklentiyi Shopify'a Dağıtın:**
   ```bash
   npm run deploy
   ```

---

## Lisans ve İthaf

[Shaz Vision](https://shazvision.com) tarafından titizlikle tasarlanmış ve geliştirilmiştir.