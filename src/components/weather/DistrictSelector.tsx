"use client";

import type { SupportedCity } from "../../types/weather";

interface DistrictSelectorProps {
  city?: SupportedCity;
  districts: string[];
  selectedDistrict: string;
  onChange: (district: string) => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function DistrictSelector({
  city = "Ankara",
  districts,
  selectedDistrict,
  onChange,
  disabled = false,
  loading = false,
}: DistrictSelectorProps) {
  const options = Array.from(
    new Set([...districts, selectedDistrict].filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b, "tr-TR"));

  const isAirport = (name: string) =>
    name.toLocaleLowerCase("tr-TR").includes("havalimanı");

  const districtOptions = options.filter((name) => !isAirport(name));

  const airportOptions = options.filter(isAirport);

  const isDisabled = disabled || loading || options.length < 2;

  return (
    <div className="district-selector">
      <label htmlFor="weather-district" className="district-selector-label">
        İlçe veya ölçüm merkezi seçin
      </label>

      <div className="district-select-wrapper">
        {/* LOCATION ICON */}

        <svg
          className="district-select-location"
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
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>

        {/* DISTRICT SELECT */}

        <select
          id="weather-district"
          className="district-select"
          value={selectedDistrict}
          onChange={(event) => onChange(event.target.value)}
          disabled={isDisabled}
          aria-describedby="weather-district-caption"
          aria-busy={loading}
        >
          {!selectedDistrict && (
            <option value="" disabled>
              {loading
                ? "Yükleniyor..."
                : options.length === 0
                  ? "Ölçüm merkezi bulunamadı"
                  : "Merkez seçin"}
            </option>
          )}

          {/* DISTRICTS */}

          {districtOptions.length > 0 && (
            <optgroup label={`${city} İlçeleri`}>
              {districtOptions.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </optgroup>
          )}

          {/* AIRPORT STATIONS */}

          {airportOptions.length > 0 && (
            <optgroup label="Havalimanları">
              {airportOptions.map((airport) => (
                <option key={airport} value={airport}>
                  {airport}
                </option>
              ))}
            </optgroup>
          )}
        </select>

        {/* CHEVRON ICON */}

        <svg
          className="district-select-chevron"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {/* DISTRICT INFORMATION */}

      <span
        id="weather-district-caption"
        className="district-selector-caption"
        aria-live="polite"
      >
        {loading ? (
          `${city} ölçüm verileri yükleniyor...`
        ) : options.length === 0 ? (
          `${city} · Ölçüm merkezi bilgisi bulunamadı`
        ) : (
          <>
            {city} · {districtOptions.length} ilçe
            {airportOptions.length > 0 &&
              ` · ${airportOptions.length} havalimanı`}
          </>
        )}
      </span>
    </div>
  );
}
