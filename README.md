# 🌤️ Türkiye Hava Durumu Uygulaması

Türkiye'nin 81 şehrinin gerçek zamanlı hava durumunu gösteren modern ve responsive bir web uygulaması.

## ✨ Özellikler

- 🌍 **Türkiye'nin 81 Şehri** - Tüm şehirlerin hava durumunu tek sayfada görüntüleyin
- 🔄 **Gerçek Zamanlı Veri** - Open-Meteo API ile güncel hava durumu bilgileri
- 📱 **Responsive Dizayn** - Mobil, tablet ve masaüstü cihazlarda mükemmel görünüm
- 🎨 **Modern UI** - Bootstrap 5 ve özel CSS ile şık tasarım
- 🌡️ **Detaylı Bilgiler** - Sıcaklık, hava durumu durumu ve rüzgar hızı
- 🖼️ **Görsel İkonlar** - Her hava durumu için özel resimler (Güneşli, Bulutlu, Yağmurlu, Karlı)
- ⚡ **Hızlı Yükleme** - Asenkron isteklerle tüm şehirlerin verileri parallel olarak çekilir

## 🚀 Kurulum ve Kullanım

### Gereksinimler
- Modern web tarayıcı (Chrome, Firefox, Safari, Edge)
- İnternet bağlantısı (API çağrıları için)
- Yerel sunucu (CORS sorunu olması nedeniyle dosyayı doğrudan açmayın)

### Adımlar

1. **Depoyu klonlayın**
   ```bash
   git clone https://github.com/ysnn0/HavaDurumu_Uygulamasi.git
   cd HavaDurumu_Uygulamasi
   ```

2. **Yerel sunucu başlatın**
   
   **VS Code Live Server ile:**
   - VS Code'da `weather/index.html` dosyasını açın
   - Sağ tıklayarak "Open with Live Server" seçeneğini seçin
   
   **Python ile:**
   ```bash
   cd weather
   python -m http.server 8000
   ```
   Ardından `http://localhost:8000` adresine gidin
   
   **Node.js http-server ile:**
   ```bash
   npm install -g http-server
   cd weather
   http-server
   ```

## 📁 Proje Yapısı

```
HavaDurumu_Uygulamasi/
├── README.md
└── weather/
    ├── index.html          # Ana HTML dosyası
    ├── cities.json         # Şehirler ve koordinatları
    ├── css/
    │   └── style.css       # Stil dosyası
    ├── js/
    │   └── app.js          # Ana JavaScript dosyası
    └── assets/
        └── images/         # Hava durumu görselleri
            ├── sunny.gif
            ├── cloudy.gif
            ├── rainy.gif
            └── snowy.gif
```

## 🛠️ Teknolojiler

- **HTML5** - Sayfa yapısı
- **CSS3** - Modern tasarım ve animasyonlar
- **JavaScript (ES6+)** - Dinamik içerik ve API entegrasyonu
- **Bootstrap 5** - Responsive grid sistemi
- **Open-Meteo API** - Açık kaynaklı hava durumu API'si

## 📊 API Bilgisi

Uygulama, **Open-Meteo** hizmetini kullanmaktadır:
- **Adres:** https://api.open-meteo.com/v1/forecast
- **Gerekli Parametreler:**
  - `latitude` - Enlem
  - `longitude` - Boylam
  - `current_weather=true` - Güncel hava durumunu getir

## 🎯 Hava Durumu Kodları

API'nin döndürdüğü kodlar aşağıdaki şekilde sınıflandırılır:

| Kod | Durum |
|-----|-------|
| 0-1 | ☀️ Güneşli |
| 2-48 | ☁️ Bulutlu |
| 51-99 | 🌧️ Yağmurlu |
| 71-86 | ❄️ Karlı |

## 🐛 Sorun Giderme

### "cities.json dosyası bulunamadı" hatası
- Uygulamayı **Live Server** veya yerel bir sunucu through çalıştırın
- Dosyayı doğrudan tarayıcıda açmayın (CORS hatası oluşur)

### API hatası veya veri gelmiyor
- İnternet bağlantınızı kontrol edin
- Tarayıcının geliştirici konsolunu (F12) açıp hataları kontrol edin
- Open-Meteo API'sinin çalışıp çalışmadığını test edin: https://api.open-meteo.com/v1/forecast?latitude=41.0082&longitude=28.9784&current_weather=true

### Görseller yüklenmiyorsa
- `assets/images/` klasöründeki resim dosyalarının mevcut olduğunu kontrol edin
- Tarayıcıda sağ tıkla → "İnceleme" → Network sekmesinde hataları kontrol edin

## 📝 Kustomizasyon

### Yeni Şehir Ekleme
`weather/cities.json` dosyasını düzenleyin:
```json
{
  "id": 82,
  "name": "Şehir Adı",
  "lat": 39.9334,
  "lon": 32.8597
}
```

### Stil Değiştirme
`css/style.css` dosyasını düzenleyerek renkleri, fontları ve efektleri özelleştirin.

### Görüntülenen Bilgileri Değiştirme
`js/app.js` dosyasında `createCityCard()` fonksiyonunu düzenleyin.

## 📄 Lisans

Bu proje MIT Lisansı altında açık kaynaktır.

## 👤 Geliştirici

- **GitHub:** [@ysnn0](https://github.com/ysnn0)

## 🤝 Katkı

Güncellemeler ve iyileştirmeler için pull request gönderebilirsiniz!

---

**❤️ Beğendiyseniz yıldız vermekten çekinmeyin!**