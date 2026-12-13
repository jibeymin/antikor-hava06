"use client";

import { useState } from "react";
import type { HadiseIconKey } from "../../types/weather";
import WeatherIcon from "./WeatherIcon";

interface WeatherConditionIconProps {
  iconKey: HadiseIconKey;
  isDay: boolean;
  mgmIconUrl: string | null;
  size?: number;
}

export default function WeatherConditionIcon({
  iconKey,
  isDay,
  mgmIconUrl,
  size = 64,
}: WeatherConditionIconProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const validMgmUrl =
    mgmIconUrl &&
    /^https:\/\/www\.mgm\.gov\.tr\/Images_Sys\/hadiseler\/[a-zA-Z0-9_-]+\.svg$/.test(
      mgmIconUrl,
    );

  if (
    iconKey === "unknown" &&
    mgmIconUrl &&
    validMgmUrl &&
    failedUrl !== mgmIconUrl
  ) {
    return (
      <img
        src={mgmIconUrl}
        alt=""
        width={size}
        height={size}
        className="weather-icon mgm-weather-icon"
        onError={() => setFailedUrl(mgmIconUrl)}
      />
    );
  }

  return <WeatherIcon iconKey={iconKey} isDay={isDay} size={size} />;
}
