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

export type SupportedCity = "Ankara" | "Adıyaman";

export type SupportedCitySlug = "ankara" | "adiyaman";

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

export interface CityWeatherResponse<TCity extends string = SupportedCity> {
  city: TCity;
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

export type WeatherResponse = CityWeatherResponse<SupportedCity>;

export type AnkaraWeatherResponse = CityWeatherResponse<"Ankara">;

export type AdiyamanWeatherResponse = CityWeatherResponse<"Adıyaman">;
