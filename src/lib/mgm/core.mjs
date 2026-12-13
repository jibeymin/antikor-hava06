const MGM_BASE_URL = "https://servis.mgm.gov.tr/web";
const MGM_ICON_BASE_URL = "https://www.mgm.gov.tr/Images_Sys/hadiseler";

const MGM_HEADERS = {
  Referer: "https://www.mgm.gov.tr/",
  Origin: "https://www.mgm.gov.tr",
  Accept: "application/json, text/plain, */*",
  "User-Agent": "Mozilla/5.0 (compatible; AntikorHavaBot/1.0)",
};

const HADISE_MAP = {
  A: { label: "Açık", iconKey: "clear" },
  AB: { label: "Az Bulutlu", iconKey: "partly-cloudy" },
  PB: { label: "Parçalı Bulutlu", iconKey: "cloudy" },
  YB: { label: "Yarım Bulutlu", iconKey: "cloudy" },
  CB: { label: "Çok Bulutlu", iconKey: "overcast" },
  GY: { label: "Güneşli", iconKey: "clear" },
  HY: { label: "Hafif Yağmurlu", iconKey: "rain" },
  Y: { label: "Yağmurlu", iconKey: "rain" },
  KY: { label: "Kuvvetli Yağmurlu", iconKey: "rain" },
  SY: { label: "Sağanak Yağışlı", iconKey: "rain" },
  HSY: { label: "Hafif Sağanak Yağışlı", iconKey: "rain" },
  KSY: { label: "Kuvvetli Sağanak Yağışlı", iconKey: "rain" },
  MSY: { label: "Mevzi Sağanak Yağışlı", iconKey: "rain" },
  G: { label: "Gökgürültülü Sağanak Yağışlı", iconKey: "storm" },
  GSY: { label: "Gökgürültülü Sağanak Yağışlı", iconKey: "storm" },
  KG: { label: "Kuvvetli Gökgürültülü Sağanak", iconKey: "storm" },
  KGY: { label: "Kuvvetli Gökgürültülü Sağanak", iconKey: "storm" },
  HK: { label: "Hafif Kar Yağışlı", iconKey: "snow" },
  K: { label: "Kar Yağışlı", iconKey: "snow" },
  KYK: { label: "Yoğun Kar Yağışlı", iconKey: "snow" },
  YKY: { label: "Yoğun Kar Yağışlı", iconKey: "snow" },
  KKY: { label: "Karla Karışık Yağmurlu", iconKey: "snow" },
  DY: { label: "Karla Karışık Yağmurlu", iconKey: "snow" },
  SIS: { label: "Sisli", iconKey: "fog" },
  PU: { label: "Puslu", iconKey: "fog" },
  D: { label: "Dumanlı / Puslu", iconKey: "fog" },
  R: { label: "Rüzgarlı", iconKey: "wind" },
  KF: { label: "Kuvvetli Rüzgar / Fırtına", iconKey: "wind" },
  DLU: { label: "Dolu", iconKey: "hail" },
};

// Monthly approximate sunrise/sunset hours (Europe/Istanbul, UTC+3) for Ankara
const ANKARA_SUN_HOURS = [
  [8.0, 17.8], // Jan
  [7.5, 18.4], // Feb
  [6.9, 19.0], // Mar
  [6.1, 19.5], // Apr
  [5.4, 20.0], // May
  [5.2, 20.4], // Jun
  [5.4, 20.3], // Jul
  [6.0, 19.7], // Aug
  [6.5, 18.9], // Sep
  [7.0, 18.1], // Oct
  [7.5, 17.5], // Nov
  [8.0, 17.4], // Dec
];

export class MgmApiError extends Error {
  constructor(message, status, endpoint) {
    super(message);
    this.name = "MgmApiError";
    this.status = status;
    this.endpoint = endpoint;
  }
}

export function cleanMgmNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }
  // MGM kaliteKontrol treats -99 and -9999 as missing values
  if (value === -99 || value <= -999) {
    return null;
  }
  return value;
}

export function resolveHadise(rawCode) {
  const code = String(rawCode ?? "").trim().toUpperCase();
  if (!code || code === "-9999" || code === "-99") {
    return {
      code: "UNKNOWN",
      label: "Bilinmiyor",
      iconKey: "unknown",
      mgmIconUrl: null,
    };
  }

  const matched = HADISE_MAP[code];
  const mgmIconUrl = `${MGM_ICON_BASE_URL}/${encodeURIComponent(code)}.svg`;

  if (matched) {
    return {
      code,
      label: matched.label,
      iconKey: matched.iconKey,
      mgmIconUrl,
    };
  }

  return {
    code,
    label: code,
    iconKey: "unknown",
    mgmIconUrl,
  };
}

export function isAnkaraDaytime(isoDate) {
  const date = isoDate ? new Date(isoDate) : new Date();
  if (Number.isNaN(date.getTime())) {
    return true;
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul",
    month: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(date);

  const month = Number(parts.find((p) => p.type === "month")?.value ?? "6");
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const decimalHour = hour + minute / 60;

  const [sunrise, sunset] =
    ANKARA_SUN_HOURS[Math.max(0, Math.min(11, month - 1))];
  return decimalHour >= sunrise && decimalHour < sunset;
}

export function normalizeTurkishSlug(value) {
  return String(value ?? "")
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ç", "c")
    .replaceAll("ğ", "g")
    .replaceAll("ı", "i")
    .replaceAll("ö", "o")
    .replaceAll("ş", "s")
    .replaceAll("ü", "u")
    .replace(/\s+/g, "-");
}

async function mgmFetch(path) {
  const url = `${MGM_BASE_URL}${path}`;
  const response = await fetch(url, {
    method: "GET",
    headers: MGM_HEADERS,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new MgmApiError(
      `MGM API HTTP ${response.status} on ${path}`,
      response.status,
      path,
    );
  }

  const data = await response.json();
  if (data && typeof data === "object" && !Array.isArray(data) && data.error) {
    throw new MgmApiError(data.message ?? data.error, response.status, path);
  }

  return data;
}

function selectAnkaraMerkez(merkezler, districtQuery) {
  if (!Array.isArray(merkezler) || merkezler.length === 0) {
    throw new Error("MGM Ankara merkez listesi boş döndü.");
  }

  const defaultMerkez =
    merkezler.find((item) => item.oncelik === 1) ?? merkezler[0];

  if (districtQuery && districtQuery.trim().length > 0) {
    const targetSlug = normalizeTurkishSlug(districtQuery);
    const exactMatch = merkezler.find(
      (item) => normalizeTurkishSlug(item.ilce) === targetSlug,
    );
    if (exactMatch) {
      return { merkez: exactMatch, defaultMerkez };
    }
    throw new Error(`Ankara ilçesi bulunamadı: ${districtQuery}`);
  }

  return { merkez: defaultMerkez, defaultMerkez };
}

async function fetchSonDurum(merkezId, stationNo) {
  if (merkezId && merkezId > 0) {
    const rows = await mgmFetch(
      `/sondurumlar?merkezid=${encodeURIComponent(merkezId)}`,
    );
    if (Array.isArray(rows) && rows.length > 0) {
      return rows[0];
    }
  }

  if (stationNo && stationNo > 0) {
    const rows = await mgmFetch(
      `/sondurumlar?istno=${encodeURIComponent(stationNo)}`,
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }

  return null;
}

async function fetchSaatlikTahmin(hourlyStationNo) {
  if (!hourlyStationNo || hourlyStationNo <= 0) {
    return null;
  }
  const rows = await mgmFetch(
    `/tahminler/saatlik?istno=${encodeURIComponent(hourlyStationNo)}`,
  );
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

export async function getAnkaraWeather(districtQuery) {
  const merkezler = await mgmFetch("/merkezler/ililcesi?il=Ankara");
  const { merkez, defaultMerkez } = selectAnkaraMerkez(
    merkezler,
    districtQuery,
  );
  const hourlyStationNo =
    merkez.saatlikTahminIstNo ?? defaultMerkez.saatlikTahminIstNo ?? null;

  const [sonDurum, saatlik] = await Promise.all([
    fetchSonDurum(merkez.merkezId, merkez.sondurumIstNo),
    fetchSaatlikTahmin(hourlyStationNo),
  ]);

  const observedAt = sonDurum?.veriZamani ?? null;
  const currentHadise = resolveHadise(sonDurum?.hadiseKodu);

  const current = {
    observedAt,
    temperature: cleanMgmNumber(sonDurum?.sicaklik),
    feelsLike: cleanMgmNumber(sonDurum?.hissedilenSicaklik),
    humidity: cleanMgmNumber(sonDurum?.nem),
    windSpeed: cleanMgmNumber(sonDurum?.ruzgarHiz),
    windDirection: cleanMgmNumber(sonDurum?.ruzgarYon),
    pressure:
      cleanMgmNumber(sonDurum?.denizeIndirgenmisBasinc) ??
      cleanMgmNumber(sonDurum?.aktuelBasinc),
    precipitationMm:
      cleanMgmNumber(sonDurum?.yagis1Saat) ??
      cleanMgmNumber(sonDurum?.yagis00Now),
    hadiseCode: currentHadise.code,
    hadiseLabel: currentHadise.label,
    iconKey: currentHadise.iconKey,
    mgmIconUrl: currentHadise.mgmIconUrl,
    isDay: isAnkaraDaytime(observedAt),
  };

  const hourly = (saatlik?.tahmin ?? []).map((item) => {
    const hadise = resolveHadise(item.hadise);
    return {
      time: item.tarih,
      temperature: cleanMgmNumber(item.sicaklik),
      feelsLike: cleanMgmNumber(item.hissedilenSicaklik),
      humidity: cleanMgmNumber(item.nem),
      windSpeed: cleanMgmNumber(item.ruzgarHizi),
      windDirection: cleanMgmNumber(item.ruzgarYonu),
      hadiseCode: hadise.code,
      hadiseLabel: hadise.label,
      iconKey: hadise.iconKey,
      mgmIconUrl: hadise.mgmIconUrl,
      isDay: isAnkaraDaytime(item.tarih),
    };
  });

  if (current.hadiseCode === "UNKNOWN" && hourly.length > 0) {
    current.hadiseCode = hourly[0].hadiseCode;
    current.hadiseLabel = hourly[0].hadiseLabel;
    current.iconKey = hourly[0].iconKey;
    current.mgmIconUrl = hourly[0].mgmIconUrl;
  }

  return {
    city: "Ankara",
    district: merkez.ilce,
    merkezId: merkez.merkezId || null,
    stationNo: merkez.sondurumIstNo || null,
    hourlyStationNo,
    source: "mgm-live",
    fetchedAt: new Date().toISOString(),
    current,
    hourly,
    districts: merkezler.map((m) => m.ilce),
  };
}
