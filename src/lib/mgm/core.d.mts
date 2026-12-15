import type {
  AdiyamanWeatherResponse,
  AnkaraWeatherResponse,
  HadiseIconKey,
  SupportedCity,
  SupportedCitySlug,
  WeatherResponse,
} from "@/types/weather";

export interface CityConfig {
  slug: SupportedCitySlug;
  city: SupportedCity;
  mgmQuery: string;
  snapshotFile: string;
  sunHours: readonly (readonly [number, number])[];
}

export declare const CITY_CONFIGS: Record<SupportedCitySlug, CityConfig>;

export declare const SUPPORTED_CITIES: SupportedCity[];

export declare class MgmApiError extends Error {
  readonly status: number;
  readonly endpoint: string;
  constructor(message: string, status: number, endpoint: string);
}

export declare function cleanMgmNumber(value: unknown): number | null;

export declare function resolveHadise(rawCode?: string | null): {
  code: string;
  label: string;
  iconKey: HadiseIconKey;
  mgmIconUrl: string | null;
};

export declare function isCityDaytime(
  isoDate?: string | null,
  cityQuery?: string,
): boolean;

export declare function isAnkaraDaytime(isoDate?: string | null): boolean;

export declare function normalizeTurkishSlug(value: string): string;

export declare function resolveCityConfig(cityQuery?: string): CityConfig;

export declare function getCityWeather(
  cityQuery?: string,
  districtQuery?: string,
): Promise<WeatherResponse>;

export declare function getAnkaraWeather(
  districtQuery?: string,
): Promise<AnkaraWeatherResponse>;

export declare function getAdiyamanWeather(
  districtQuery?: string,
): Promise<AdiyamanWeatherResponse>;
