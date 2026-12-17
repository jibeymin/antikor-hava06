"use client";

import { useCallback, useEffect, useState } from "react";

import type {
  SupportedCity,
  SupportedCitySlug,
  WeatherResponse,
} from "../types/weather";

const CITY_NAMES: Record<SupportedCitySlug, SupportedCity> = {
  ankara: "Ankara",
  adiyaman: "Adıyaman",
};

interface WeatherSelection {
  city: SupportedCitySlug;
  district: string | null;
}

interface WeatherRequestState {
  requestKey: string;
  data: WeatherResponse | null;
  loading: boolean;
  error: string | null;
}

type DistrictCache = Partial<Record<SupportedCitySlug, string[]>>;

export default function useWeather(initialCity: SupportedCitySlug = "ankara") {
  const [selection, setSelection] = useState<WeatherSelection>({
    city: initialCity,
    district: null,
  });

  const [refreshKey, setRefreshKey] = useState(0);

  const [districtCache, setDistrictCache] = useState<DistrictCache>({});

  const [requestState, setRequestState] = useState<WeatherRequestState>({
    requestKey: "",
    data: null,
    loading: true,
    error: null,
  });

  const selectedCity = selection.city;
  const requestedDistrict = selection.district;

  const selectedCityName = CITY_NAMES[selectedCity];

  const requestKey = JSON.stringify([
    selectedCity,
    requestedDistrict,
    refreshKey,
  ]);

  /* =====================================================
     API REQUEST
     ===================================================== */

  useEffect(() => {
    const controller = new AbortController();

    setRequestState({
      requestKey,
      data: null,
      loading: true,
      error: null,
    });

    async function fetchWeather() {
      try {
        const params = new URLSearchParams();

        params.set("city", selectedCity);

        if (requestedDistrict) {
          params.set("district", requestedDistrict);
        }

        const endpoint = `/api/weather?${params.toString()}`;

        const response = await fetch(endpoint, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API hatası: ${response.status}`);
        }

        const result: WeatherResponse = await response.json();

        /* RESPONSE VALIDATION */

        if (
          !result ||
          !result.current ||
          !Array.isArray(result.hourly) ||
          typeof result.district !== "string" ||
          result.city !== selectedCityName ||
          typeof result.fetchedAt !== "string" ||
          (result.source !== "mgm-live" && result.source !== "github-snapshot")
        ) {
          throw new Error("Hava durumu verisi geçersiz.");
        }

        if (controller.signal.aborted) {
          return;
        }

        /* DISTRICT CACHE — CITY BASED */

        setDistrictCache((previous) => {
          const responseDistricts = Array.isArray(result.districts)
            ? result.districts.filter(
                (district): district is string =>
                  typeof district === "string" && district.trim().length > 0,
              )
            : [];

          const availableDistricts =
            responseDistricts.length > 0
              ? responseDistricts
              : (previous[selectedCity] ?? []);

          const nextDistricts = Array.from(
            new Set([...availableDistricts, result.district]),
          ).sort((a, b) => a.localeCompare(b, "tr-TR"));

          return {
            ...previous,
            [selectedCity]: nextDistricts,
          };
        });

        /* SUCCESS */

        setRequestState({
          requestKey,
          data: result,
          loading: false,
          error: null,
        });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Hava durumu verisi alınamadı:", error);

        setRequestState({
          requestKey,
          data: null,
          loading: false,
          error:
            "Hava durumu verileri şu anda alınamıyor. Lütfen tekrar deneyin.",
        });
      }
    }

    void fetchWeather();

    return () => {
      controller.abort();
    };
  }, [selectedCity, selectedCityName, requestedDistrict, requestKey]);

  /* =====================================================
     CITY CHANGE
     ===================================================== */

  const changeCity = useCallback((city: SupportedCitySlug) => {
    setSelection((previous) => {
      if (previous.city === city) {
        return previous;
      }

      return {
        city,
        district: null,
      };
    });
  }, []);

  /* =====================================================
     DISTRICT CHANGE
     ===================================================== */

  const changeDistrict = useCallback((district: string) => {
    const normalizedDistrict = district.trim();

    setSelection((previous) => {
      const nextDistrict = normalizedDistrict || null;

      if (previous.district === nextDistrict) {
        return previous;
      }

      return {
        ...previous,
        district: nextDistrict,
      };
    });
  }, []);

  /* =====================================================
     REFRESH
     ===================================================== */

  const refresh = useCallback(() => {
    setRefreshKey((previous) => previous + 1);
  }, []);

  /* =====================================================
     SAFE DERIVED STATE
     ===================================================== */

  const isCurrentRequest = requestState.requestKey === requestKey;

  const data = isCurrentRequest ? requestState.data : null;

  const loading = !isCurrentRequest || requestState.loading;

  const error = isCurrentRequest ? requestState.error : null;

  const districts = districtCache[selectedCity] ?? [];

  const selectedDistrict = requestedDistrict ?? data?.district ?? "";

  const isSnapshot = data?.source === "github-snapshot";

  const isLive = data?.source === "mgm-live";

  const hasDistrictMismatch = Boolean(
    data && requestedDistrict && requestedDistrict !== data.district,
  );

  /* =====================================================
     RETURN
     ===================================================== */

  return {
    data,
    loading,
    error,

    selectedCity,
    selectedCityName,
    selectedDistrict,
    requestedDistrict,
    districts,

    isSnapshot,
    isLive,
    hasDistrictMismatch,

    changeCity,
    changeDistrict,
    refresh,
  };
}
