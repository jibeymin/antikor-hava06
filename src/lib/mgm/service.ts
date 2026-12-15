import { readFile } from "node:fs/promises";
import path from "node:path";
import type {
  AdiyamanWeatherResponse,
  AnkaraWeatherResponse,
  WeatherResponse,
} from "@/types/weather";
import {
  CITY_CONFIGS,
  getAdiyamanWeather,
  getAnkaraWeather,
  getCityWeather,
  isAnkaraDaytime,
  isCityDaytime,
  MgmApiError,
  normalizeTurkishSlug,
  resolveCityConfig,
  resolveHadise,
  SUPPORTED_CITIES,
} from "./core.mjs";

export {
  CITY_CONFIGS,
  getAdiyamanWeather,
  getAnkaraWeather,
  getCityWeather,
  isAnkaraDaytime,
  isCityDaytime,
  MgmApiError,
  normalizeTurkishSlug,
  resolveCityConfig,
  resolveHadise,
  SUPPORTED_CITIES,
};

export async function readCitySnapshot(
  cityQuery = "ankara",
): Promise<WeatherResponse | null> {
  const config = resolveCityConfig(cityQuery);
  try {
    const snapshotPath = path.join(process.cwd(), "data", config.snapshotFile);
    const raw = await readFile(snapshotPath, "utf-8");
    const parsed = JSON.parse(raw) as WeatherResponse;
    return {
      ...parsed,
      source: "github-snapshot",
    };
  } catch {
    return null;
  }
}

export async function readAnkaraSnapshot(): Promise<AnkaraWeatherResponse | null> {
  return (await readCitySnapshot("ankara")) as AnkaraWeatherResponse | null;
}

export async function readAdiyamanSnapshot(): Promise<AdiyamanWeatherResponse | null> {
  return (await readCitySnapshot("adiyaman")) as AdiyamanWeatherResponse | null;
}

export async function getCityWeatherWithFallback(
  cityQuery = "ankara",
  districtQuery?: string,
): Promise<WeatherResponse> {
  const config = resolveCityConfig(cityQuery);
  try {
    return await getCityWeather(config.slug, districtQuery);
  } catch (liveError) {
    if (!districtQuery) {
      const snapshot = await readCitySnapshot(config.slug);
      if (snapshot) {
        return snapshot;
      }
    }
    throw liveError;
  }
}

export async function getAnkaraWeatherWithFallback(
  districtQuery?: string,
): Promise<AnkaraWeatherResponse> {
  return (await getCityWeatherWithFallback(
    "ankara",
    districtQuery,
  )) as AnkaraWeatherResponse;
}

export async function getAdiyamanWeatherWithFallback(
  districtQuery?: string,
): Promise<AdiyamanWeatherResponse> {
  return (await getCityWeatherWithFallback(
    "adiyaman",
    districtQuery,
  )) as AdiyamanWeatherResponse;
}
