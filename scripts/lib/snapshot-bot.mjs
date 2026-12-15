import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getCityWeather, resolveCityConfig } from "../../src/lib/mgm/core.mjs";

function stripVolatileFields(payload) {
  const { fetchedAt: _ignored, source: _source, ...rest } = payload;
  return rest;
}

export async function syncCitySnapshot(cityQuery, districtQuery) {
  const config = resolveCityConfig(cityQuery);
  const outputPath = path.join(process.cwd(), "data", config.snapshotFile);

  const fresh = await getCityWeather(config.slug, districtQuery);
  const nextPayload = {
    ...fresh,
    source: "github-snapshot",
  };

  let previousPayload = null;
  try {
    const raw = await readFile(outputPath, "utf-8");
    previousPayload = JSON.parse(raw);
  } catch {
    // No existing snapshot yet
  }

  if (
    previousPayload &&
    JSON.stringify(stripVolatileFields(previousPayload)) ===
      JSON.stringify(stripVolatileFields(nextPayload))
  ) {
    console.log(
      `${config.city} (${nextPayload.district}) hava durumu verisi değişmedi; dosya korunuyor.`,
    );
    return { city: config.city, updated: false, outputPath };
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(nextPayload, null, 2)}\n`, "utf-8");
  console.log(
    `${config.city} (${nextPayload.district}) verisi güncellendi -> ${outputPath} (${nextPayload.hourly.length} saatlik kayıt)`,
  );
  return { city: config.city, updated: true, outputPath };
}
