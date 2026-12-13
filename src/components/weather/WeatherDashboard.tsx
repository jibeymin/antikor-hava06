"use client";

import { useEffect, useState } from "react";

import type { AnkaraWeatherResponse } from "../../types/weather";

import DistrictSelector from "./DistrictSelector";
import CurrentWeatherCard from "./CurrentWeatherCard";
import WeatherMetrics from "./WeatherMetrics";
import HourlyForecastList from "./HourlyForecastList";

import { formatWeatherDate, formatWeatherTime } from "./weatherFormat";
import WeatherSkeleton from "./WeatherSkeleton";

export default function WeatherDashboard() {
  const [data, setData] = useState<AnkaraWeatherResponse | null>(null);

  const [districts, setDistricts] = useState<string[]>([]);

  const [requestedDistrict, setRequestedDistrict] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();

        if (requestedDistrict) {
          params.set("district", requestedDistrict);
        }

        const query = params.toString();

        const endpoint = query ? `/api/weather?${query}` : "/api/weather";

        const response = await fetch(endpoint, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API hatası: ${response.status}`);
        }

        const result: AnkaraWeatherResponse = await response.json();

        if (
          !result.current ||
          !Array.isArray(result.hourly) ||
          typeof result.district !== "string"
        ) {
          throw new Error("Hava durumu verisi geçersiz.");
        }

        if (controller.signal.aborted) return;

        setData(result);

        setDistricts((previous) =>
          Array.from(
            new Set([
              ...(result.districts?.length ? result.districts : previous),
              result.district,
            ]),
          ),
        );
      } catch (err) {
        if (controller.signal.aborted) return;

        console.error("Hava durumu verisi alınamadı:", err);

        setError(
          "Hava durumu verileri şu anda alınamıyor. Lütfen tekrar deneyin.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchWeather();

    return () => {
      controller.abort();
    };
  }, [requestedDistrict, refreshKey]);

  function handleDistrictChange(district: string) {
    setLoading(true);
    setError(null);
    setRequestedDistrict(district);
  }

  function handleRefresh() {
    setLoading(true);
    setError(null);
    setRefreshKey((previous) => previous + 1);
  }

  const selectedDistrict = requestedDistrict || data?.district || "";

  const isSnapshot = data?.source === "github-snapshot";

  return (
    <div className="weather-dashboard" aria-busy={loading}>
      <div className="weather-dashboard-toolbar">
        <DistrictSelector
          districts={districts}
          selectedDistrict={selectedDistrict}
          onChange={handleDistrictChange}
          disabled={loading}
        />

        <button
          type="button"
          className="weather-refresh-button"
          onClick={handleRefresh}
          disabled={loading}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={loading ? "weather-refresh-spinning" : ""}
            aria-hidden="true"
          >
            <path d="M20 7v5h-5" />
            <path d="M4 17v-5h5" />
            <path d="M6 8a7 7 0 0 1 12-2l2 6" />
            <path d="M18 16a7 7 0 0 1-12 2l-2-6" />
          </svg>

          <span>{loading ? "Yükleniyor" : "Yenile"}</span>
        </button>
      </div>

      {loading && <WeatherSkeleton />}

      {!loading && error && (
        <div className="weather-error-state surface-card" role="alert">
          <div className="weather-error-icon">!</div>

          <h2>Veriler alınamadı</h2>

          <p>{error}</p>

          <button
            type="button"
            className="weather-retry-button"
            onClick={handleRefresh}
          >
            Tekrar Dene
          </button>
        </div>
      )}

      {!loading && !error && data && (
        <>
          <div className="weather-data-status">
            <div
              className={`weather-source-badge ${
                isSnapshot ? "weather-source-snapshot" : "weather-source-live"
              }`}
            >
              <span className="weather-source-dot" />

              {isSnapshot ? "Yedek MGM verisi" : "MGM verisi"}
            </div>

            <span className="weather-update-time">
              Son veri alımı: {formatWeatherDate(data.fetchedAt)}
              {" · "}
              {formatWeatherTime(data.fetchedAt)}
            </span>
          </div>

          {isSnapshot && (
            <div className="weather-snapshot-notice">
              MGM canlı verilerine şu anda ulaşılamıyor olabilir. GitHub botu
              tarafından kaydedilen yedek veriler gösteriliyor.
            </div>
          )}

          {requestedDistrict && requestedDistrict !== data.district && (
            <div className="weather-snapshot-notice">
              Seçilen ilçe: {requestedDistrict}. Gösterilen veri:{" "}
              {data.district}.
            </div>
          )}

          <CurrentWeatherCard
            city={data.city}
            district={data.district}
            current={data.current}
          />

          <WeatherMetrics current={data.current} />

          <HourlyForecastList key={data.district} hourly={data.hourly} />

          <footer className="weather-dashboard-footer">
            <span>Antikor Hava 06</span>

            <span>Meteorolojik veri kaynağı: MGM</span>
          </footer>
        </>
      )}
    </div>
  );
}
