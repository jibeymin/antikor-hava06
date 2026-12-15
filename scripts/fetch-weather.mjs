import { CITY_CONFIGS } from "../src/lib/mgm/core.mjs";
import { syncCitySnapshot } from "./lib/snapshot-bot.mjs";

function getTargetCities() {
  const cityArg = process.argv.find((arg) => arg.startsWith("--city="));
  if (cityArg) {
    return [cityArg.slice("--city=".length)];
  }
  if (process.env.WEATHER_CITIES) {
    return process.env.WEATHER_CITIES.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return Object.keys(CITY_CONFIGS);
}

async function main() {
  const cities = getTargetCities();
  const failures = [];

  for (const city of cities) {
    try {
      await syncCitySnapshot(city);
    } catch (error) {
      failures.push({ city, error });
      console.error(`${city} hava durumu botu başarısız:`, error);
    }
  }

  if (failures.length > 0) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Hava durumu botu başarısız:", error);
  process.exit(1);
});
