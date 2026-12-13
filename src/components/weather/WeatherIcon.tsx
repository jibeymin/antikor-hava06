import type { HadiseIconKey } from "../../types/weather";

interface WeatherIconProps {
  iconKey: HadiseIconKey;
  isDay?: boolean;
  size?: number;
  className?: string;
}

function Sun() {
  return (
    <g className="weather-icon-sun">
      <circle cx="24" cy="24" r="9" />
      <path d="M24 3v6M24 39v6" />
      <path d="M3 24h6M39 24h6" />
      <path d="m9 9 4 4M35 35l4 4" />
      <path d="m9 39 4-4M35 13l4-4" />
    </g>
  );
}

function Moon() {
  return (
    <g className="weather-icon-moon">
      <path d="M40 29A17 17 0 0 1 19 7a18 18 0 1 0 21 22Z" />
    </g>
  );
}

function Cloud() {
  return (
    <path
      className="weather-icon-cloud"
      d="M13 36h26a10 10 0 0 0 0-20h-2a13 13 0 0 0-25-2 11 11 0 0 0 1 22Z"
    />
  );
}

export default function WeatherIcon({
  iconKey,
  isDay = true,
  size = 64,
  className = "",
}: WeatherIconProps) {
  function renderIcon() {
    switch (iconKey) {
      case "clear":
        return isDay ? <Sun /> : <Moon />;

      case "partly-cloudy":
        return (
          <>
            <g transform="translate(-2 -3) scale(.8)">
              {isDay ? <Sun /> : <Moon />}
            </g>

            <g transform="translate(6 14) scale(.8)">
              <Cloud />
            </g>
          </>
        );

      case "cloudy":
        return <Cloud />;

      case "overcast":
        return (
          <>
            <g transform="translate(7 -4) scale(.8)" opacity=".55">
              <Cloud />
            </g>

            <g transform="translate(-1 8) scale(.9)">
              <Cloud />
            </g>
          </>
        );

      case "rain":
        return (
          <>
            <g transform="translate(2 -4) scale(.9)">
              <Cloud />
            </g>

            <g className="weather-icon-rain">
              <path d="m15 36-3 7" />
              <path d="m25 36-3 7" />
              <path d="m35 36-3 7" />
            </g>
          </>
        );

      case "storm":
        return (
          <>
            <g transform="translate(2 -4) scale(.9)">
              <Cloud />
            </g>

            <path
              className="weather-icon-storm"
              d="m26 28-9 12h9l-3 7 13-15H26l4-4"
            />
          </>
        );

      case "snow":
        return (
          <>
            <g transform="translate(2 -4) scale(.9)">
              <Cloud />
            </g>

            <g className="weather-icon-snow">
              <path d="M14 35v8M10 39h8" />
              <path d="m11 36 6 6m0-6-6 6" />

              <path d="M34 35v8M30 39h8" />
              <path d="m31 36 6 6m0-6-6 6" />

              <path d="M24 39v7M21 42.5h6" />
            </g>
          </>
        );

      case "fog":
        return (
          <>
            <g transform="translate(5 -5) scale(.8)">
              <Cloud />
            </g>

            <g className="weather-icon-fog">
              <path d="M6 32h36" />
              <path d="M10 38h28" />
              <path d="M6 44h36" />
            </g>
          </>
        );

      case "wind":
        return (
          <g className="weather-icon-wind">
            <path d="M5 16h27a5 5 0 1 0-5-5" />
            <path d="M4 24h36a5 5 0 1 0-5-5" />
            <path d="M7 32h24a5 5 0 1 1-5 5" />
          </g>
        );

      case "hail":
        return (
          <>
            <g transform="translate(2 -4) scale(.9)">
              <Cloud />
            </g>

            <g className="weather-icon-snow">
              <circle cx="13" cy="37" r="2" />
              <circle cx="24" cy="41" r="2" />
              <circle cx="35" cy="37" r="2" />
            </g>
          </>
        );

      case "unknown":
      default:
        return (
          <g className="weather-icon-unknown">
            <circle cx="24" cy="24" r="19" />
            <path d="M18 18a6 6 0 1 1 8 6c-2 1-2 3-2 5" />
            <circle cx="24" cy="35" r="1" />
          </g>
        );
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`weather-icon ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {renderIcon()}
    </svg>
  );
}
