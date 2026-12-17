"use client";

import useWeather from "../../hooks/useWeather";

import CitySwitcher from "./CitySwitcher";
import DistrictSelector from "./DistrictSelector";
import CurrentWeatherCard from "./CurrentWeatherCard";
import WeatherMetrics from "./WeatherMetrics";
import HourlyForecastList from "./HourlyForecastList";
import WeatherSkeleton from "./WeatherSkeleton";

import { formatWeatherDate, formatWeatherTime } from "./weatherFormat";

export default function WeatherDashboard() {
  const {
    data,
    loading,
    error,

    selectedCity,
    selectedCityName,
    selectedDistrict,
    requestedDistrict,
    districts,

    isSnapshot,
    hasDistrictMismatch,

    changeCity,
    changeDistrict,
    refresh,
  } = useWeather();

  return (
    <div className="weather-dashboard">
      {/* =================================================
          DASHBOARD TOOLBAR
          ================================================= */}

      <div className="weather-dashboard-toolbar">
        <div className="weather-toolbar-filters">
          <CitySwitcher selectedCity={selectedCity} onChange={changeCity} />

          <DistrictSelector
            city={selectedCityName}
            districts={districts}
            selectedDistrict={selectedDistrict}
            onChange={changeDistrict}
            loading={loading}
          />
        </div>

        {/* REFRESH BUTTON */}

        <button
          type="button"
          className="weather-refresh-button"
          onClick={refresh}
          disabled={loading}
          aria-label={`${selectedCityName} hava durumu verilerini yenile`}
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

      {/* =================================================
          WEATHER CONTENT
          ================================================= */}

      <div className="weather-dashboard-content" aria-busy={loading}>
        {/* LOADING STATE */}

        {loading && <WeatherSkeleton />}

        {/* ERROR STATE */}

        {!loading && error && (
          <div className="weather-error-state surface-card" role="alert">
            <div className="weather-error-icon" aria-hidden="true">
              !
            </div>

            <h2>Veriler alınamadı</h2>

            <p>
              {selectedCityName} için{" "}
              {error.charAt(0).toLocaleLowerCase("tr-TR") + error.slice(1)}
            </p>

            <button
              type="button"
              className="weather-retry-button"
              onClick={refresh}
            >
              Yeniden Dene
            </button>
          </div>
        )}

        {/* EMPTY STATE */}

        {!loading && !error && !data && (
          <div className="weather-error-state surface-card">
            <div className="weather-error-icon" aria-hidden="true">
              !
            </div>

            <h2>Hava durumu verisi bulunamadı</h2>

            <p>
              {selectedCityName} için gösterilebilecek meteorolojik veri
              bulunamadı.
            </p>

            <button
              type="button"
              className="weather-retry-button"
              onClick={refresh}
            >
              Yeniden Dene
            </button>
          </div>
        )}

        {/* SUCCESS STATE */}

        {!loading && !error && data && (
          <div
            className="weather-results"
            key={`${data.city}-${data.district}`}
          >
            {/* DATA STATUS */}

            <div className="weather-data-status">
              <div
                className={`weather-source-badge ${
                  isSnapshot ? "weather-source-snapshot" : "weather-source-live"
                }`}
              >
                <span className="weather-source-dot" aria-hidden="true" />

                {isSnapshot ? "Yedek MGM verisi" : "MGM verisi"}
              </div>

              <span className="weather-update-time">
                Son veri alımı: {formatWeatherDate(data.fetchedAt)}
                {" · "}
                {formatWeatherTime(data.fetchedAt)}
              </span>
            </div>

            {/* SNAPSHOT NOTICE */}

            {isSnapshot && (
              <div className="weather-snapshot-notice" role="status">
                {data.city} için MGM canlı verilerine şu anda ulaşılamıyor
                olabilir. GitHub botu tarafından kaydedilen yedek meteorolojik
                veriler gösteriliyor.
              </div>
            )}

            {/* DISTRICT FALLBACK NOTICE */}

            {hasDistrictMismatch && (
              <div className="weather-snapshot-notice" role="status">
                Seçilen ölçüm merkezi: <strong>{requestedDistrict}</strong>.
                Gösterilen veri:{" "}
                <strong>
                  {data.city} / {data.district}
                </strong>
                .
              </div>
            )}

            {/* CURRENT WEATHER */}

            <CurrentWeatherCard
              city={data.city}
              district={data.district}
              current={data.current}
            />

            {/* WEATHER METRICS */}

            <WeatherMetrics current={data.current} />

            {/* HOURLY FORECAST */}

            <HourlyForecastList
              key={`${data.city}-${data.district}`}
              hourly={data.hourly}
            />
          </div>
        )}
      </div>

      {/* =================================================
          FOOTER
          ================================================= */}

      <footer className="weather-dashboard-footer">
        <span>Antikor Hava 06</span>

        <span>Ankara & Adıyaman · Meteorolojik veri kaynağı: MGM</span>
      </footer>
    </div>
  );
}
