import type { CurrentWeather } from "../../types/weather";

import WeatherIcon from "./WeatherIcon";

import {
  formatWeatherValue,
  formatWeatherTime,
  formatWeatherDate,
} from "./weatherFormat";
import WeatherConditionIcon from "./WeatherConditionIcon";

interface CurrentWeatherCardProps {
  city: string;
  district: string;
  current: CurrentWeather;
}

export default function CurrentWeatherCard({
  city,
  district,
  current,
}: CurrentWeatherCardProps) {
  return (
    <section
      className="current-weather-card fade-in"
      aria-label="Anlık hava durumu"
    >
      <div className="current-weather-header">
        <div className="current-weather-location">
          <div className="weather-location-icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </div>

          <div>
            <h2>
              {district}, {city}
            </h2>

            <p>{formatWeatherDate(current.observedAt)}</p>
          </div>
        </div>

        <div className="weather-observation">
          <span>Son ölçüm</span>

          <strong>{formatWeatherTime(current.observedAt)}</strong>
        </div>
      </div>

      <div className="current-weather-content">
        <div className="current-weather-info">
          <span className="weather-temperature-label">Anlık sıcaklık</span>

          <div className="weather-temperature">
            <span>{formatWeatherValue(current.temperature)}</span>

            {current.temperature !== null && (
              <span className="weather-temperature-unit">°C</span>
            )}
          </div>

          <h3
            className="weather-condition"
            title={`MGM hadise kodu: ${current.hadiseCode}`}
          >
            {current.iconKey === "unknown"
              ? "Durum bilgisi sınırlı"
              : current.hadiseLabel || "Durum bilinmiyor"}
          </h3>

          <p className="weather-feels-like">
            Hissedilen sıcaklık{" "}
            <strong>{formatWeatherValue(current.feelsLike, "°C")}</strong>
          </p>
        </div>

        <div className="current-weather-visual">
          <div className="weather-icon-glow" />
          <WeatherConditionIcon
            iconKey={current.iconKey}
            isDay={current.isDay}
            mgmIconUrl={current.mgmIconUrl}
            size={160}
          />
        </div>
      </div>

      <div className="current-weather-footer">
        <div className="weather-period">
          <WeatherIcon iconKey="clear" isDay={current.isDay} size={24} />

          <span>{current.isDay ? "Gündüz" : "Gece"}</span>
        </div>

        <span className="weather-provider">Meteoroloji Genel Müdürlüğü</span>
      </div>
    </section>
  );
}
