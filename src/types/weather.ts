export type HadiseIconKey =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "overcast"
  | "rain"
  | "storm"
  | "snow"
  | "fog"
  | "wind"
  | "hail"
  | "unknown";

export interface CurrentWeather {
  observedAt: string | null;
  temperature: number | null;
  feelsLike: number | null;
  humidity: number | null;
  windSpeed: number | null;
  windDirection: number | null;
  pressure: number | null;
  precipitationMm: number | null;
  hadiseCode: string;
  hadiseLabel: string;
  iconKey: HadiseIconKey;
  mgmIconUrl: string | null;
  isDay: boolean;
}

export interface HourlyForecastItem {
  time: string;
  temperature: number | null;
  feelsLike: number | null;
  humidity: number | null;
  windSpeed: number | null;
  windDirection: number | null;
  hadiseCode: string;
  hadiseLabel: string;
  iconKey: HadiseIconKey;
  mgmIconUrl: string | null;
  isDay: boolean;
}

export interface AnkaraWeatherResponse {
  city: "Ankara";
  district: string;
  merkezId: number | null;
  stationNo: number | null;
  hourlyStationNo: number | null;
  source: "mgm-live" | "github-snapshot";
  fetchedAt: string;
  current: CurrentWeather;
  hourly: HourlyForecastItem[];
  districts?: string[];
}
