import type { CurrentWeather } from "../../types/weather";

import { formatWeatherValue, formatWindDirection } from "./weatherFormat";

type MetricType = "humidity" | "wind" | "pressure" | "precipitation";

interface MetricIconProps {
  type: MetricType;
}

function MetricIcon({ type }: MetricIconProps) {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "humidity" && (
        <>
          <path d="M12 2.5C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12.5Z" />
          <path d="M8 15a4 4 0 0 0 4 4" />
        </>
      )}

      {type === "wind" && (
        <>
          <path d="M3 8h12a3 3 0 1 0-3-3" />
          <path d="M2 12h18a2.5 2.5 0 1 0-2.5-2.5" />
          <path d="M4 16h11a3 3 0 1 1-3 3" />
        </>
      )}

      {type === "pressure" && (
        <>
          <path d="M4.9 19a10 10 0 1 1 14.2 0" />
          <path d="m12 14 4-5" />
          <circle cx="12" cy="14" r="1.5" />
          <path d="M7 19h10" />
        </>
      )}

      {type === "precipitation" && (
        <>
          <path d="M6 15h12a4 4 0 0 0 0-8h-1a6 6 0 0 0-11-1 4.5 4.5 0 0 0 0 9Z" />
          <path d="m8 18-1 3" />
          <path d="m13 18-1 3" />
          <path d="m18 18-1 3" />
        </>
      )}
    </svg>
  );
}

interface MetricCardProps {
  type: MetricType;
  label: string;
  value: string;
  description: string;
}

function MetricCard({ type, label, value, description }: MetricCardProps) {
  return (
    <article className={`weather-metric-card metric-${type}`}>
      <div className="metric-icon">
        <MetricIcon type={type} />
      </div>

      <div className="metric-content">
        <span className="metric-label">{label}</span>

        <strong className="metric-value">{value}</strong>

        <span className="metric-description">{description}</span>
      </div>
    </article>
  );
}

export default function WeatherMetrics({
  current,
}: {
  current: CurrentWeather;
}) {
  return (
    <section
      className="weather-metrics-section fade-in"
      aria-labelledby="weather-metrics-title"
    >
      <div className="weather-section-heading">
        <div>
          <h2 id="weather-metrics-title">Meteorolojik Detaylar</h2>

          <p>Güncel hava koşullarının ayrıntıları</p>
        </div>
      </div>

      <div className="weather-metrics-grid">
        <MetricCard
          type="humidity"
          label="Nem"
          value={formatWeatherValue(current.humidity, "%")}
          description="Bağıl nem oranı"
        />

        <MetricCard
          type="wind"
          label="Rüzgâr"
          value={formatWeatherValue(current.windSpeed, " km/sa")}
          description={
            current.windDirection !== null
              ? `Yön: ${formatWindDirection(current.windDirection)}`
              : "Rüzgâr yönü bilinmiyor"
          }
        />

        <MetricCard
          type="pressure"
          label="Basınç"
          value={formatWeatherValue(current.pressure, " hPa")}
          description="Atmosfer basıncı"
        />

        <MetricCard
          type="precipitation"
          label="Yağış"
          value={formatWeatherValue(current.precipitationMm, " mm")}
          description="Ölçülen yağış miktarı"
        />
      </div>
    </section>
  );
}
