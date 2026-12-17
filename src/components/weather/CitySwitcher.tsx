"use client";

import type { SupportedCitySlug } from "../../types/weather";

interface CitySwitcherProps {
  selectedCity: SupportedCitySlug;
  onChange: (city: SupportedCitySlug) => void;
}

const CITIES: {
  slug: SupportedCitySlug;
  name: string;
  plateCode: string;
}[] = [
  {
    slug: "ankara",
    name: "Ankara",
    plateCode: "06",
  },
  {
    slug: "adiyaman",
    name: "Adıyaman",
    plateCode: "02",
  },
];

export default function CitySwitcher({
  selectedCity,
  onChange,
}: CitySwitcherProps) {
  return (
    <div className="city-switcher">
      <span id="weather-city-label" className="city-switcher-label">
        İl seçin
      </span>

      <div
        className="city-switcher-options"
        role="group"
        aria-labelledby="weather-city-label"
      >
        {CITIES.map((city) => {
          const isSelected = selectedCity === city.slug;

          return (
            <button
              key={city.slug}
              type="button"
              className={`city-switcher-button ${
                isSelected ? "city-switcher-active" : ""
              }`}
              aria-pressed={isSelected}
              onClick={() => {
                if (!isSelected) {
                  onChange(city.slug);
                }
              }}
            >
              <span className="city-switcher-plate">{city.plateCode}</span>

              <span className="city-switcher-name">{city.name}</span>

              {isSelected && (
                <svg
                  className="city-switcher-check"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <span className="city-switcher-caption">
        2 il için meteorolojik veriler
      </span>
    </div>
  );
}
