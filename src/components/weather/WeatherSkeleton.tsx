export default function WeatherSkeleton() {
  return (
    <div className="weather-skeleton" role="status" aria-live="polite">
      <span className="sr-only">Hava durumu verileri yükleniyor.</span>

      <div aria-hidden="true">
        {/* CURRENT WEATHER */}

        <section className="surface-card skeleton-current-card">
          <div className="skeleton-header">
            <div className="skeleton-location">
              <div className="skeleton-block skeleton-location-icon" />

              <div className="skeleton-location-text">
                <div className="skeleton-block skeleton-width-lg" />
                <div className="skeleton-block skeleton-width-sm" />
              </div>
            </div>

            <div className="skeleton-block skeleton-width-xs" />
          </div>

          <div className="skeleton-weather-content">
            <div className="skeleton-weather-info">
              <div className="skeleton-block skeleton-width-md" />

              <div className="skeleton-block skeleton-temperature" />

              <div className="skeleton-block skeleton-width-lg" />

              <div className="skeleton-block skeleton-width-md" />
            </div>

            <div className="skeleton-block skeleton-weather-icon" />
          </div>

          <div className="skeleton-footer">
            <div className="skeleton-block skeleton-width-sm" />

            <div className="skeleton-block skeleton-width-md" />
          </div>
        </section>

        {/* WEATHER METRICS */}

        <section className="weather-metrics-section">
          <div className="skeleton-block skeleton-section-title" />

          <div className="weather-metrics-grid">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="surface-card skeleton-metric-card">
                <div className="skeleton-block skeleton-metric-icon" />

                <div className="skeleton-block skeleton-width-sm" />

                <div className="skeleton-block skeleton-metric-value" />

                <div className="skeleton-block skeleton-width-lg" />
              </div>
            ))}
          </div>
        </section>

        {/* HOURLY FORECAST */}

        <section className="hourly-forecast-section">
          <div className="skeleton-block skeleton-section-title" />

          <div className="skeleton-hourly-slider">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="surface-card skeleton-hourly-card">
                <div className="skeleton-block skeleton-width-xs" />

                <div className="skeleton-block skeleton-hourly-icon" />

                <div className="skeleton-block skeleton-hourly-temperature" />

                <div className="skeleton-block skeleton-width-sm" />

                <div className="skeleton-block skeleton-width-md" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
