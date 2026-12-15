# Antikor Hava — Ankara & Adıyaman Hava Durumu Botu & Backend

MGM (`servis.mgm.gov.tr/web`) üzerinden Ankara ve Adıyaman anlık/saatlik hava durumu verilerini çeken, saatlik GitHub Actions botu ve Vercel API servisi.

## Mimari Özeti

- **Vercel Backend API:** `GET /api/weather`
  - Varsayılan (geriye dönük uyumlu): `GET /api/weather` -> **Ankara** (opsiyonel `?district=Cankaya` ve `?mode=snapshot`)
  - Adıyaman: `GET /api/weather?city=adiyaman` (opsiyonel `?district=Kahta` ve `?mode=snapshot`)
  - 1 saat Vercel CDN cache (`s-maxage=3600, stale-while-revalidate=600`)
  - Harici web/mobil uygulamalar için CORS açık (`Access-Control-Allow-Origin: *`)
  - MGM erişilemezse otomatik olarak GitHub botunun kaydettiği `data/ankara-weather.json` veya `data/adiyaman-weather.json` yedeğine düşer.
- **GitHub Günlük Bot:** `.github/workflows/hourly-weather-bot.yml`
  - Her gün Türkiye saatiyle 14:02'de (`2 11 * * *` UTC) `node scripts/fetch-weather.mjs` çalıştırır.
  - Veri değiştiğinde `data/ankara-weather.json` ve `data/adiyaman-weather.json` dosyalarını otomatik commitler.
- **Beyza (UI / Tasarım) İçin Hazır Dosyalar:**
  - `src/styles/tokens.ts` ve `src/app/globals.css`: Verilen tüm renk ve `radius` token'ları.
  - `src/types/weather.ts`: `SupportedCity`, `WeatherResponse`, `AnkaraWeatherResponse`, `AdiyamanWeatherResponse`, `CurrentWeather`, `HourlyForecastItem`, `HadiseIconKey` tipleri.
  - `src/app/page.tsx`: Beyza kendi tasarım bileşenlerini buraya bağlayabilir.
  - `BEYZA_UI_PLAN.md`: Beyza için Ankara + Adıyaman UI planı.

## API Yanıt Örneği (`GET /api/weather`)

```json
{
  "city": "Ankara",
  "district": "Keçiören",
  "merkezId": 90601,
  "stationNo": 17130,
  "hourlyStationNo": 17130,
  "source": "mgm-live",
  "fetchedAt": "2026-12-13T00:18:44.558Z",
  "current": {
    "observedAt": "2026-12-13T00:14:00.000Z",
    "temperature": 7.1,
    "feelsLike": 7.1,
    "humidity": 82,
    "windSpeed": 10.44,
    "windDirection": 220,
    "pressure": 1009.2,
    "precipitationMm": 0.28,
    "hadiseCode": "HY",
    "hadiseLabel": "Hafif Yağmurlu",
    "iconKey": "rain",
    "mgmIconUrl": "https://www.mgm.gov.tr/Images_Sys/hadiseler/HY.svg",
    "isDay": false
  },
  "hourly": [
    {
      "time": "2026-12-13T03:00:00.000Z",
      "temperature": 4,
      "feelsLike": 4,
      "humidity": 91,
      "windSpeed": 14,
      "windDirection": 177,
      "hadiseCode": "KKY",
      "hadiseLabel": "Karla Karışık Yağmurlu",
      "iconKey": "snow",
      "mgmIconUrl": "https://www.mgm.gov.tr/Images_Sys/hadiseler/KKY.svg",
      "isDay": false
    }
  ],
  "districts": ["Akyurt", "Altındağ", "Çankaya", "Keçiören"]
}
```

## UI `iconKey` Değerleri

Beyza kendi UI ikonlarını `iconKey` üzerinden eşleştirebilir veya istenirse doğrudan `mgmIconUrl` alanını kullanabilir:

| `iconKey` | Anlamı |
| :--- | :--- |
| `clear` | Açık (`isDay` true=güneş, false=ay) |
| `partly-cloudy` | Az Bulutlu |
| `cloudy` | Parçalı / Yarım Bulutlu |
| `overcast` | Çok Bulutlu |
| `rain` | Yağmur / Sağanak |
| `storm` | Gökgürültülü Sağanak |
| `snow` | Kar / Karla Karışık Yağmur |
| `fog` | Sis / Pus |
| `wind` | Rüzgarlı / Fırtına |
| `hail` | Dolu |
| `unknown` | Tanımsız |

## Komutlar

```bash
npm install
npm run dev                 # Lokal geliştirme (http://localhost:3000/api/weather)
npm run bot:fetch           # Ankara botunu manuel çalıştırıp data/ankara-weather.json üretir
npm run bot:fetch:adiyaman  # Adıyaman botunu manuel çalıştırıp data/adiyaman-weather.json üretir
npm run bot:fetch:all       # Ankara ve Adıyaman botlarını birlikte çalıştırır
npm run typecheck           # TypeScript kontrolü
npm run build               # Production build
```
