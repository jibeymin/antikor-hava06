"use client";

import { useRef } from "react";
import type { HourlyForecastItem } from "../../types/weather";

import WeatherIcon from "./WeatherIcon";

import { formatWeatherTime, formatWeatherValue } from "./weatherFormat";
import WeatherConditionIcon from "./WeatherConditionIcon";

interface HourlyForecastListProps {
  hourly: HourlyForecastItem[];
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

function HumidityIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12Z" />
    </svg>
  );
}

function WindIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8h12a3 3 0 1 0-3-3" />
      <path d="M2 12h18a2.5 2.5 0 1 0-2.5-2.5" />
      <path d="M4 16h11a3 3 0 1 1-3 3" />
    </svg>
  );
}

function formatShortDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "short",
    timeZone: "Europe/Istanbul",
  }).format(date);
}

function HourlyForecastCard({
  item,
  isFirst,
}: {
  item: HourlyForecastItem;
  isFirst: boolean;
}) {
  return (
    <article
      className={`hourly-forecast-card ${
        isFirst ? "hourly-forecast-first" : ""
      }`}
    >
      <div className="hourly-card-header">
        <span className="hourly-date">{formatShortDate(item.time)}</span>

        <time className="hourly-time" dateTime={item.time}>
          {formatWeatherTime(item.time)}
        </time>
      </div>

      <div className="hourly-weather-icon">
        <WeatherConditionIcon
          iconKey={item.iconKey}
          isDay={item.isDay}
          mgmIconUrl={item.mgmIconUrl}
          size={48}
        />
      </div>

      <strong className="hourly-temperature">
        {formatWeatherValue(item.temperature, "°")}
      </strong>

      <span className="hourly-condition" title={item.hadiseLabel}>
        {item.iconKey === "unknown"
          ? "Durum bilinmiyor"
          : item.hadiseLabel || "Bilinmiyor"}
      </span>

      <div className="hourly-card-divider" />

      <div className="hourly-details">
        <div
          className="hourly-detail hourly-humidity"
          aria-label={`Nem: ${formatWeatherValue(item.humidity, "%")}`}
        >
          <HumidityIcon />

          <span>{formatWeatherValue(item.humidity, "%")}</span>
        </div>

        <div
          className="hourly-detail hourly-wind"
          aria-label={`Rüzgâr: ${formatWeatherValue(item.windSpeed, " km/sa")}`}
        >
          <WindIcon />

          <span>{formatWeatherValue(item.windSpeed, " km/sa")}</span>
        </div>

        <span className="hourly-feels-like">
          Hissedilen {formatWeatherValue(item.feelsLike, "°")}
        </span>
      </div>
    </article>
  );
}

export default function HourlyForecastList({
  hourly,
}: HourlyForecastListProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const forecasts = [...hourly].sort(
    (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
  );

  function scrollSlider(direction: "left" | "right") {
    const slider = sliderRef.current;

    if (!slider) return;

    const scrollAmount = slider.clientWidth * 0.75;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    slider.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      className="hourly-forecast-section fade-in"
      aria-labelledby="hourly-forecast-title"
    >
      <div className="weather-section-heading">
        <div>
          <h2 id="hourly-forecast-title">Saatlik Tahmin</h2>

          <p>Önümüzdeki saatlerde beklenen hava koşulları</p>
        </div>

        {forecasts.length > 1 && (
          <div className="hourly-slider-controls">
            <button
              type="button"
              className="hourly-slider-button"
              onClick={() => scrollSlider("left")}
              aria-label="Önceki saatleri göster"
            >
              <ArrowIcon direction="left" />
            </button>

            <button
              type="button"
              className="hourly-slider-button"
              onClick={() => scrollSlider("right")}
              aria-label="Sonraki saatleri göster"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        )}
      </div>

      {forecasts.length === 0 ? (
        <div className="hourly-empty-state">
          <WeatherIcon iconKey="unknown" size={40} />

          <h3>Saatlik tahmin bulunamadı</h3>

          <p>Bu ilçe için saatlik hava durumu verileri şu anda mevcut değil.</p>
        </div>
      ) : (
        <div
          ref={sliderRef}
          className="hourly-forecast-slider"
          role="region"
          aria-label="Saatlik hava durumu tahminleri"
          tabIndex={0}
        >
          {forecasts.map((item, index) => (
            <HourlyForecastCard
              key={`${item.time}-${index}`}
              item={item}
              isFirst={index === 0}
            />
          ))}
        </div>
      )}
    </section>
  );
}
