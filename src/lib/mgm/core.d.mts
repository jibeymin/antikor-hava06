import type { AnkaraWeatherResponse, HadiseIconKey } from "@/types/weather";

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

export declare function isAnkaraDaytime(isoDate?: string | null): boolean;

export declare function normalizeTurkishSlug(value: string): string;

export declare function getAnkaraWeather(
  districtQuery?: string,
): Promise<AnkaraWeatherResponse>;
