import { NextRequest, NextResponse } from "next/server";
import {
  getCityWeatherWithFallback,
  MgmApiError,
  readCitySnapshot,
  resolveCityConfig,
  SUPPORTED_CITIES,
} from "@/lib/mgm/service";

export const dynamic = "force-dynamic";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const CACHE_HEADERS: Record<string, string> = {
  // 1 saat Vercel CDN önbelleği + 10 dakika stale-while-revalidate
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const cityParam = searchParams.get("city") ?? undefined;
  const district = searchParams.get("district") ?? undefined;
  const mode = searchParams.get("mode");

  let cityLabel = "Ankara";

  try {
    const config = resolveCityConfig(cityParam);
    cityLabel = config.city;

    if (mode === "snapshot") {
      const snapshot = await readCitySnapshot(config.slug);
      if (!snapshot) {
        return NextResponse.json(
          { error: `${cityLabel} için henüz kayıtlı snapshot bulunamadı.` },
          { status: 404, headers: CORS_HEADERS },
        );
      }

      return NextResponse.json(snapshot, {
        status: 200,
        headers: { ...CORS_HEADERS, ...CACHE_HEADERS },
      });
    }

    const weather = await getCityWeatherWithFallback(config.slug, district);

    return NextResponse.json(weather, {
      status: 200,
      headers: { ...CORS_HEADERS, ...CACHE_HEADERS },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Bilinmeyen sunucu hatası";

    const isUnsupportedCity = message.includes("Desteklenmeyen il");
    const isNotFound =
      isUnsupportedCity || message.includes("ilçesi bulunamadı");
    const status = isNotFound
      ? 404
      : error instanceof MgmApiError
        ? 502
        : 500;

    return NextResponse.json(
      {
        error: isUnsupportedCity
          ? "Desteklenmeyen il seçildi."
          : `${cityLabel} hava durumu verisi alınamadı.`,
        detail: message,
        ...(isUnsupportedCity ? { supportedCities: SUPPORTED_CITIES } : {}),
      },
      { status, headers: CORS_HEADERS },
    );
  }
}
