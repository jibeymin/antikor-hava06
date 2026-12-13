import { readFile } from "node:fs/promises";
import path from "node:path";
import type { AnkaraWeatherResponse } from "@/types/weather";
import {
  getAnkaraWeather,
  isAnkaraDaytime,
  MgmApiError,
  normalizeTurkishSlug,
  resolveHadise,
} from "./core.mjs";

export {
  getAnkaraWeather,
  isAnkaraDaytime,
  MgmApiError,
  normalizeTurkishSlug,
  resolveHadise,
};

export async function readAnkaraSnapshot(): Promise<AnkaraWeatherResponse | null> {
  try {
    const snapshotPath = path.join(
      process.cwd(),
      "data",
      "ankara-weather.json",
    );
    const raw = await readFile(snapshotPath, "utf-8");
    const parsed = JSON.parse(raw) as AnkaraWeatherResponse;
    return {
      ...parsed,
      source: "github-snapshot",
    };
  } catch {
    return null;
  }
}

export async function getAnkaraWeatherWithFallback(
  districtQuery?: string,
): Promise<AnkaraWeatherResponse> {
  try {
    return await getAnkaraWeather(districtQuery);
  } catch (liveError) {
    if (!districtQuery) {
      const snapshot = await readAnkaraSnapshot();
      if (snapshot) {
        return snapshot;
      }
    }
    throw liveError;
  }
}
