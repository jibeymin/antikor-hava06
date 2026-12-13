# Beyza UI & Tasarım Planı (`antikor-hava`)

Bu doküman; hazır olan **Ankara Hava Durumu Backend & Saatlik Bot** yapısının üzerine **UI ve tasarım katmanını** kodlarken izleyeceğin dosya yapısını, tema token'larını, API veri sözleşmesini ve bileşen planını özetler.

---

## 1. Dokunmaman Gereken Backend & Bot Dosyaları

Aşağıdaki dosyalar backend, Vercel yayını ve saatlik GitHub botu tarafından yönetilir:

- `src/app/api/weather/route.ts` — Ana hava durumu API endpoint'i
- `src/app/api/health/route.ts` — Sağlık kontrolü endpoint'i
- `src/lib/mgm/*` — MGM veri çekme ve normalizasyon katmanı
- `scripts/fetch-ankara.mjs` — Saatlik veri çekme botu
- `.github/workflows/hourly-weather-bot.yml` — GitHub Actions saatlik çalışma akışı
- `data/ankara-weather.json` — Botun güncellediği yedek JSON verisi
- `vercel.ts` — Vercel CDN önbellek ve framework ayarları

---

## 2. Senin Kullanacağın Hazır Dosyalar

- **`src/styles/tokens.ts`** — Tema renk ve köşe yuvarlaklığı objesi
- **`src/app/globals.css`** — `:root` CSS değişkenleri (`--color-primary`, `--color-text`, `--radius-base` vb.)
- **`src/types/weather.ts`** — `AnkaraWeatherResponse`, `CurrentWeather`, `HourlyForecastItem`, `HadiseIconKey` tipleri
- **`src/app/page.tsx`** — Şu an placeholder içerir; kendi ana ekranını buraya bağlayacaksın

### Tema Token'ları

| Token | CSS Değişkeni | Değer | Kullanım Önerisi |
| :--- | :--- | :--- | :--- |
| `primary` | `--color-primary` | `#00082D` | Ana arka plan / birincil yüzey |
| `primaryHover` | `--color-primary-hover` | `#0D1C4D` | Birincil buton / kart hover durumu |
| `primaryActive` | `--color-primary-active` | `#00105C` | Aktif / seçili öğe durumu |
| `secondary` | `--color-secondary` | `transparent` | İkincil buton / hayalet kart |
| `secondaryHover` | `--color-secondary-hover` | `#15275A` | İkincil buton / liste satırı hover |
| `text` | `--color-text` | `#F2F4FF` | Ana metin, sıcaklık değeri |
| `icon` | `--color-icon` | `#B4B4B4` | Yardımcı ikonlar, ikincil metin/saat etiketleri |
| `border` | `--color-border` | `#B4B4B4` | Kart ve input kenarlıkları |
| `disabled` | `--color-disabled` | `#273963` | Pasif buton / yükleme iskeleti |
| `disabledText` | `--color-disabled-text` | `#B4B4B4` | Pasif metin |
| `danger` | `--color-danger` | `#E11D48` | Hata kutusu / yeniden dene vurgusu |
| `dangerHover` | `--color-danger-hover` | `#BE123C` | Hata butonu hover |
| `focusRing` | `--color-focus-ring` | `#B4B4B4` | Klavye odak (`focus-visible`) çerçevesi |
| `radius` | `--radius-base` | `12px` | Kart, buton ve input köşe yuvarlaklığı |

---

## 3. API Kullanımı (`GET /api/weather`)

UI içinden veriyi çekmek için:

- **Varsayılan Ankara (Merkez / Keçiören):** `fetch("/api/weather")`
- **İlçe seçimi:** `fetch("/api/weather?district=Cankaya")` (veya API'den dönen `districts` listesinden seçilen ilçe)
- **Yedek snapshot:** `fetch("/api/weather?mode=snapshot")`

### Önemli Veri Alanları

- **`current` (Anlık Durum):**
  - `temperature`, `feelsLike` (`number | null`) — Sıcaklık ve hissedilen (°C)
  - `humidity` (`number | null`) — Nem (%)
  - `windSpeed` (`number | null`), `windDirection` (`number | null`) — Rüzgar hızı (km/s) ve yön açısı (derece; ikonu döndürmek için `rotate(${windDirection}deg)`)
  - `pressure` (`number | null`) — Basınç (hPa)
  - `precipitationMm` (`number | null`) — Yağış miktarı (mm)
  - `hadiseCode`, `hadiseLabel` — Örn. `"HY"`, `"Hafif Yağmurlu"`
  - `iconKey` — Senin özel UI ikonların için standart anahtar
  - `mgmIconUrl` — İstersen doğrudan MGM'nin SVG ikon adresi
  - `isDay` (`boolean`) — Ankara saatine göre gündüz/gece ayrımı (güneş vs ay ikonu için)
  - `observedAt` — Ölçüm zamanı (ISO string, ekranda `Europe/Istanbul` saatine göre biçimlendir)

- **`hourly` (Saatlik Tahmin Dizisi):**
  - Her eleman: `time`, `temperature`, `feelsLike`, `humidity`, `windSpeed`, `windDirection`, `hadiseCode`, `hadiseLabel`, `iconKey`, `mgmIconUrl`, `isDay`

### UI İkon Eşleştirme Listesi (`iconKey`)

| `iconKey` | Durum | Önerilen İkon Varyantı |
| :--- | :--- | :--- |
| `clear` | Açık | `isDay ? Güneş : Ay` |
| `partly-cloudy` | Az Bulutlu | `isDay ? Güneş+Bulut : Ay+Bulut` |
| `cloudy` | Parçalı Bulutlu | Bulutlu |
| `overcast` | Çok Bulutlu | Çift/Koyu Bulut |
| `rain` | Yağmur / Sağanak | Yağmurlu Bulut |
| `storm` | Gökgürültülü Sağanak | Şimşekli Bulut |
| `snow` | Kar / Karla Karışık | Kar Tanesi / Karlı Bulut |
| `fog` | Sis / Pus | Sis Çizgileri |
| `wind` | Rüzgarlı / Fırtına | Rüzgar Dalgası |
| `hail` | Dolu | Dolu Taneli Bulut |
| `unknown` | Tanımsız | Varsayılan bilgi/bulut ikonu |

---

## 4. Önerilen UI Bileşen Planı (`src/components/weather/`)

Kendi tasarımını şu modüler yapıda kurgulayabilirsin:

1. **`WeatherDashboard.tsx` (Client Component):**
   - `/api/weather` üzerinden veriyi çeker, seçilen ilçeyi (`district`) yönetir.
   - `loading`, `error` (`--color-danger` + yeniden dene butonu) ve başarılı veri durumlarını yönetir.
   - `districts` dizisini kullanarak ilçe seçici (`select` veya chip listesi) gösterir.
2. **`CurrentWeatherCard.tsx`:**
   - Seçili ilçe adı, son ölçüm saati (`observedAt`), büyük sıcaklık (`temperature`), hissedilen (`feelsLike`), `WeatherIcon`, durum metni (`hadiseLabel`) ve alt metrikler (nem, rüzgar, basınç, yağış).
3. **`HourlyForecastList.tsx`:**
   - `hourly` dizisini yatay kaydırılabilir kartlar veya liste halinde gösterir (`12px` radius, `secondaryHover: #15275A`).
   - Her satırda saat (`HH:mm`), `WeatherIcon`, sıcaklık ve rüzgar/nem özeti yer alır.
4. **`WeatherIcon.tsx`:**
   - `iconKey` + `isDay` (ve istenirse fallback olarak `mgmIconUrl`) alıp özel SVG ikonunu döndürür.

---

## 5. Geliştirme Akışı

```bash
npm install
npm run dev
```

Tarayıcıda:
- UI önizleme: `http://localhost:3000`
- Canlı API JSON: `http://localhost:3000/api/weather`

Değişikliklerin bittiğinde tip kontrolü ve build alarak doğrula:

```bash
npm run typecheck
npm run build
```
