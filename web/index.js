const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('*', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="tr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Vision UI - Admin Dashboard</title>
      <link rel="stylesheet" href="https://unpkg.com/@shopify/polaris@12.0.0/build/esm/styles.css" />
      <style>
        :root {
          --p-color-bg-surface: #ffffff;
          --p-color-text: #202223;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "San Francisco", "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
          background-color: #f6f6f7;
          margin: 0;
          padding: 24px;
          color: #202223;
        }
        .vision-admin-card {
          background: #ffffff;
          border-radius: 12px;
          padding: 28px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          margin-bottom: 24px;
          border: 1px solid #e1e3e5;
        }
        .vision-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #e1e3e5;
          padding-bottom: 20px;
          margin-bottom: 24px;
        }
        .vision-title {
          font-size: 22px;
          font-weight: 700;
          color: #1a1a1a;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .vision-badge {
          background: #e4e8ff;
          color: #4549e5;
          font-size: 12px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .vision-btn-primary {
          background: #008060;
          color: #ffffff;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 8px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: background 0.2s ease;
        }
        .vision-btn-primary:hover {
          background: #006e52;
        }
        .vision-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .vision-feature-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 20px;
        }
        .vision-feature-title {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 6px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .vision-feature-desc {
          font-size: 13px;
          color: #64748b;
          margin: 0;
          line-height: 1.4;
        }
        .vision-status-dot {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          display: inline-block;
        }
      </style>
    </head>
    <body>
      <div style="max-width: 1000px; margin: 0 auto;">
        
        <div class="vision-admin-card">
          <div class="vision-header">
            <div>
              <h1 class="vision-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#6366f1" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                <span>Vision Product UI Library</span>
                <span class="vision-badge">v2.0 Active</span>
              </h1>
              <p style="color: #6d7175; font-size: 14px; margin-top: 6px; margin-bottom: 0;">
                Mağazanız için 19 adet ultra-premium dönüşüm bloğu ve dinamik widget koleksiyonu.
              </p>
            </div>
            
            <a href="https://admin.shopify.com/store/vision-sh/themes/190613455141/editor" target="_top" class="vision-btn-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
              <span>Tema Özelleştiriciye Git</span>
            </a>
          </div>

          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px; color: #1a1a1a;">🚀 Aktif Özellikler ve Modüller</h3>
          
          <div class="vision-grid">
            <div class="vision-feature-box">
              <div class="vision-feature-title">
                <span class="vision-status-dot"></span>
                <span>Yapışkan Satın Al Barı</span>
              </div>
              <p class="vision-feature-desc">Müşteri aşağı kaydırdığında ekranın altında sabit kalan hızlı satın alma barı.</p>
            </div>

            <div class="vision-feature-box">
              <div class="vision-feature-title">
                <span class="vision-status-dot"></span>
                <span>Sepetten Kaçış Modalı</span>
              </div>
              <p class="vision-feature-desc">Müşteri sayfadan ayrılırken çalışan indirim kuponlu ve zaman sayaçlı pop-up.</p>
            </div>

            <div class="vision-feature-box">
              <div class="vision-feature-title">
                <span class="vision-status-dot"></span>
                <span>Canlı Satış Bildirimleri</span>
              </div>
              <p class="vision-feature-desc">Sol altta beliren sosyal kanıt ve sipariş bildirim kartları.</p>
            </div>

            <div class="vision-feature-box">
              <div class="vision-feature-title">
                <span class="vision-status-dot"></span>
                <span>WhatsApp Canlı Destek</span>
              </div>
              <p class="vision-feature-desc">Mağaza sağ altta yüzen doğrudan iletişim butonu.</p>
            </div>

            <div class="vision-feature-box">
              <div class="vision-feature-title">
                <span class="vision-status-dot"></span>
                <span>Beden Tablosu & Pop-up</span>
              </div>
              <p class="vision-feature-desc">Ürün detay sayfaları için beden rehberi ve popup modalı.</p>
            </div>

            <div class="vision-feature-box">
              <div class="vision-feature-title">
                <span class="vision-status-dot"></span>
                <span>Birlikte Sık Alınanlar</span>
              </div>
              <p class="vision-feature-desc">Tamamlayıcı ürün paketleri ve otomatik sepet entegrasyonu.</p>
            </div>
          </div>
        </div>

        <div class="vision-admin-card" style="background: #edf2f7; border-color: #cbd5e1;">
          <h4 style="margin: 0 0 8px 0; font-size: 15px; color: #1e293b;">💡 Nasıl Kullanılır?</h4>
          <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">
            Tüm özellikleri mağazanızda aktifleştirmek için <strong>"Tema Özelleştiriciye Git"</strong> butonuna basabilir, sol taraftaki <strong>App Embeds</strong> sekmesinden <em>Vision Global Settings</em>'i açıp sağ özelleştirme menüsünü kullanabilirsiniz.
          </p>
        </div>

      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Vision UI Admin Server listening on port ${PORT}`);
});
