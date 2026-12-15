# Beyza UI & Tasarım Planı (`antikor-hava`)

Bu doküman; hazır olan **Ankara & Adıyaman Hava Durumu Backend & Günlük Bot** yapısının üzerine **UI ve tasarım katmanını** kodlarken izleyeceğin dosya yapısını, tema token'larını, çoklu il (Ankara + Adıyaman) API veri sözleşmesini ve bileşen planını özetler.

> **Not:** Mevcut Ankara veri bağlantısı (`GET /api/weather`) geriye dönük uyumlu şekilde korunmuştur. `city` parametresi verilmediğinde varsayılan olarak Ankara verisi dönmeye devam eder.

---

## 1. Dokunmaman Gereken Backend & Bot Dosyaları

Aşağıdaki dosyalar backend, Vercel yayını ve saatlik GitHub botu tarafından yönetilir:

- `src/app/api/weather/route.ts` — Ana hava durumu API endpoint'i (`city` + `district` + `mode` destekli)
- `src/app/api/health/route.ts` — Sağlık kontrolü endpoint'i
- `src/lib/mgm/*` — MGM veri çekme ve normalizasyon katmanı
- `scripts/fetch-ankara.mjs`, `scripts/fetch-adiyaman.mjs`, `scripts/fetch-weather.mjs`, `scripts/lib/snapshot-bot.mjs` — Saatlik veri çekme botları
- `- `.github/workflows/hourly-weather-bot.yml` — GitHub Actions günlük (14:02 TRT) çalışma akışı
- `data/ankara-weather.json` — Ankara için botun güncellediği yedek JSON verisi
- `data/adiyaman-weather.json` — Adıyaman için botun güncellediği yedek JSON verisi
- `vercel.ts` — Vercel CDN önbellek ve framework ayarları

---

## 2. Senin Kullanacağın Hazır Dosyalar

- **`src/styles/tokens.ts`** — Tema renk ve köşe yuvarlaklığı objesi
- **`src/app/globals.css`** — `:root` CSS değişkenleri (`--color-primary`, `--color-text`, `--radius-base` vb.)
- **`src/types/weather.ts`** — `SupportedCity`, `WeatherResponse`, `AnkaraWeatherResponse`, `AdiyamanWeatherResponse`, `CurrentWeather`, `HourlyForecastItem`, `HadiseIconKey` tipleri
- **`src/app/page.tsx`** — Şu an placeholder içerir; kendi ana ekranını buraya bağlayacaksın

### Tema Token'ları

| Token | CSS Değişkeni | Değer | Kullanım Önerisi |
| :--- | :--- | :--- | :--- |
| `primary` | `--color-primary` | `#00082D` | Ana arka plan / birincil yüzey |
| `primaryHover` | `--color-primary-hover` | `#0D1C4D` | Birincil buton / kart hover durumu |
| `primaryActive` | `--color-primary-active` | `#00105C` | Aktif / seçili il & ilçe sekmesi |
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

Desteklenen iller: **`Ankara`** ve **`Adıyaman`**.

UI içinden veriyi çekmek için:

- **Varsayılan Ankara (Merkez / Keçiören):** `fetch("/api/weather")` veya `fetch("/api/weather?city=ankara")`
- **Ankara ilçe seçimi:** `fetch("/api/weather?city=ankara&district=Cankaya")` (veya geriye dönük uyumlu `fetch("/api/weather?district=Cankaya")`)
- **Adıyaman (Merkez):** `fetch("/api/weather?city=adiyaman")`
- **Adıyaman ilçe seçimi:** `fetch("/api/weather?city=adiyaman&district=Kahta")`
  - Adıyaman ilçeleri/istasyonları (`districts` dizisinden gelir): `Adıyaman Havalimanı`, `Besni`, `Çelikhan`, `Gerger`, `Gölbaşı`, `Kahta`, `Merkez`, `Samsat`, `Sincik`, `Tut`
- **Yedek snapshot:**
  - Ankara: `fetch("/api/weather?mode=snapshot")`
  - Adıyaman: `fetch("/api/weather?city=adiyaman&mode=snapshot")`

> **Önemli UI Detayı (`Gölbaşı` Çakışması):** Hem Ankara'da hem Adıyaman'da `Gölbaşı` ilçesi bulunduğu için ilçe isteği atarken **her zaman `city` ve `district` parametrelerini birlikte** gönder (`/api/weather?city=adiyaman&district=Gölbaşı`).

### Önemli Veri Alanları (`WeatherResponse`)

- **Üst Düzey Alanlar:**
  - `city` (`"Ankara" | "Adıyaman"`) — Seçili il adı
  - `district` (`string`) — Seçili ilçe/istasyon adı
  - `districts` (`string[]`) — Seçili ilin tüm ilçe ve istasyon listesi
  - `source` (`"mgm-live" | "github-snapshot"`) — Canlı MGM verisi mi yoksa yedek snapshot mı
- **`current` (Anlık Durum):**
  - `temperature`, `feelsLike` (`number | null`) — Sıcaklık ve hissedilen (°C)
  - `humidity` (`number | null`) — Nem (%)
  - `windSpeed` (`number | null`), `windDirection` (`number | null`) — Rüzgar hızı (km/s) ve yön açısı (derece; ikonu döndürmek için `rotate(${windDirection}deg)`)
  - `pressure` (`number | null`) — Basınç (hPa)
  - `precipitationMm` (`number | null`) — Yağış miktarı (mm)
  - `hadiseCode`, `hadiseLabel` — Örn. `"HY"`, `"Hafif Yağmurlu"`
  - `iconKey` — Senin özel UI ikonların için standart anahtar
  - `mgmIconUrl` — İstersen doğrudan MGM'nin SVG ikon adresi
  - `isDay` (`boolean`) — Seçili ilin (`Ankara` veya `Adıyaman`) yerel saatine ve gün doğumu/batımı aralığına göre gündüz/gece ayrımı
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
   - `selectedCity` (`"ankara" | "adiyaman"`) ve `selectedDistrict` (`string | null`) state'lerini yönetir.
   - İl değiştiğinde `selectedDistrict` sıfırlanır (`null`) ve `/api/weather?city=${selectedCity}` çekilir; böylece eski ilin ilçe adı yeni ile taşınmaz.
   - `loading`, `error` (`--color-danger` + yeniden dene butonu) ve başarılı veri durumlarını yönetir; hızlı il/ilçe değişimlerinde yarış durumunu (race condition) önlemek için `AbortController` kullanır.
   - İsteğe bağlı olarak seçili ili/ilçeyi URL query'sine (`?city=adiyaman&district=Kahta`) veya `localStorage`'a yazar.
2. **`CitySwitcher.tsx` (İl Seçici — Yeni):**
   - Üst alanda `Ankara` ve `Adıyaman` arasında tek tıkla geçiş sağlayan segmented control / sekme grubu.
   - Aktif sekme: `--color-primary-active` (`#00105C`), kenarlık: `--color-border`, hover: `--color-primary-hover` (`#0D1C4D`), köşe yuvarlaklığı: `12px`.
   - Klavye erişilebilirliği için `role="tablist"` / `aria-selected` ve `--color-focus-ring` odak halkası.
3. **`DistrictSelector.tsx` (İlçe Seçici):**
   - Seçili ilin API yanıtından dönen `districts` dizisini gösterir (Ankara için 29, Adıyaman için 10 ilçe).
   - Mobilde yatay kaydırılabilir chip listesi veya kompakt `<select>`, masaüstünde chip grid olarak kurgulanabilir.
4. **`CurrentWeatherCard.tsx`:**
   - İl + İlçe adı (örn. `Adıyaman • Merkez` veya `Ankara • Çankaya`), son ölçüm saati (`observedAt`), büyük sıcaklık (`temperature`), hissedilen (`feelsLike`), `WeatherIcon`, durum metni (`hadiseLabel`) ve alt metrikler (nem, rüzgar, basınç, yağış).
   - Yedek verideyken (`source === "github-snapshot"`) küçük bir bilgi rozeti gösterilebilir.
5. **`HourlyForecastList.tsx`:**
   - `hourly` dizisini yatay kaydırılabilir kartlar veya liste halinde gösterir (`12px` radius, `secondaryHover: #15275A`).
   - Her satırda saat (`HH:mm`), `WeatherIcon`, sıcaklık ve rüzgar/nem özeti yer alır.
6. **`WeatherIcon.tsx`:**
   - `iconKey` + `isDay` (ve istenirse fallback olarak `mgmIconUrl`) alıp özel SVG ikonunu döndürür.

---

## 5. Tasarım & UX Kontrol Listesi (Ankara + Adıyaman)

- [ ] İlk açılışta Ankara varsayılan olarak gelir; üstteki `Ankara | Adıyaman` seçicisiyle Adıyaman'a anında geçilir.
- [ ] İl değiştirildiğinde ilçe listesi ve seçili ilçe yeni ile göre sıfırlanır.
- [ ] Yükleme anında `--color-disabled` (`#273963`) skeleton kartları görünür.
- [ ] Ağ/API hatasında `--color-danger` (`#E11D48`) hata kutusu ve "Yeniden Dene" butonu görünür.
- [ ] Tüm etkileşimli öğelerde `12px` radius ve `:focus-visible` için `--color-focus-ring` kullanılır.
- [ ] Mobil (360px+) ve masaüstü ekranlarda il/ilçe seçicileri taşma yapmaz.

---

## 6. Geliştirme Akışı

```bash
npm install
npm run dev
```

Tarayıcıda:
- UI önizleme: `http://localhost:3000`
- Canlı Ankara API JSON: `http://localhost:3000/api/weather`
- Canlı Adıyaman API JSON: `http://localhost:3000/api/weather?city=adiyaman`
- Örnek Adıyaman İlçe JSON: `http://localhost:3000/api/weather?city=adiyaman&district=Kahta`

Değişikliklerin bittiğinde tip kontrolü ve build alarak doğrula:

```bash
npm run typecheck
npm run build
```
