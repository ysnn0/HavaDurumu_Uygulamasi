// API URL
const API_BASE_URL = "https://api.open-meteo.com/v1/forecast";

// HTML Elementleri
const citiesContainer = document.getElementById('cities-container');
const loadingIndicator = document.getElementById('loading');

// Hava durumu koduna göre simge seçici
function getWeatherStatus(code) {
    // Görsel yollarını kontrol et!
    const path = 'assets/images/';
    
    if (code === 0 || code === 1) return { type: 'Güneşli', image: path + 'sunny.gif' };
    if (code >= 2 && code <= 48) return { type: 'Bulutlu', image: path + 'cloudy.gif' };
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) return { type: 'Yağmurlu', image: path + 'rainy.gif' };
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return { type: 'Karlı', image: path + 'snowy.gif' };
    
    return { type: 'Bulutlu', image: path + 'cloudy.gif' };
}

// Şehir kartı HTML'i
function createCityCard(city, weather) {
    const status = getWeatherStatus(weather.weathercode);
    return `
        <div class="col">
            <div class="card weather-card h-100 shadow-sm">
                <div class="card-header-custom">${city.name}</div>
                <div class="weather-img-container">
                    <img src="${status.image}" alt="${status.type}" class="img-fluid" onerror="this.src='https://via.placeholder.com/150?text=Resim+Yok'">
                </div>
                <div class="card-body text-center">
                    <div class="temperature">${weather.temperature}°</div>
                    <div class="weather-status-text">${status.type}</div>
                    <div class="mt-2 text-muted small">💨 ${weather.windspeed} km/s</div>
                </div>
            </div>
        </div>
    `;
}

// Hava durumunu çek
async function fetchWeather(lat, lon) {
    const url = `${API_BASE_URL}?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('API Hatası');
    return (await res.json()).current_weather;
}

// ANA FONKSİYON
async function initApp() {
    try {
        // Adım 1: JSON Dosyasını Oku
        console.log("JSON aranıyor...");
        const response = await fetch('cities.json');
        
        if (!response.ok) {
            throw new Error(`cities.json dosyası bulunamadı! (Hata Kodu: ${response.status})`);
        }

        const data = await response.json();
        
        if (!data.cities) {
            throw new Error("JSON dosyasında 'cities' listesi bulunamadı! Dosya içeriğini kontrol et.");
        }

        console.log(`${data.cities.length} şehir bulundu. Hava durumu çekiliyor...`);

        // Adım 2: API İstekleri
        const promises = data.cities.map(async city => {
            try {
                const weather = await fetchWeather(city.lat, city.lon);
                return createCityCard(city, weather);
            } catch (err) {
                console.error(`${city.name} için veri alınamadı`, err);
                return ''; // Hata alan şehri boş geç
            }
        });

        const htmlArray = await Promise.all(promises);

        // Adım 3: Ekrana Bas
        citiesContainer.innerHTML = htmlArray.join('');
        loadingIndicator.style.display = 'none';
        citiesContainer.style.display = 'flex'; // Grid yapısını göster

    } catch (error) {
        // HATAYI EKRANA BASAN KISIM
        console.error("KRİTİK HATA:", error);
        loadingIndicator.innerHTML = `
            <div class="alert alert-danger">
                <h4>💥 Bir Hata Oluştu!</h4>
                <p>${error.message}</p>
                <hr>
                <small>Eğer "CORS" veya "Fetch" hatası görüyorsan, projeyi klasörden çift tıklayarak açtığın içindir. 
                Lütfen <strong>Live Server</strong> kullan.</small>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', initApp);