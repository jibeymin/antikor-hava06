import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getAnkaraWeather } from "../src/lib/mgm/core.mjs";

const OUTPUT_PATH = path.join(process.cwd(), "data", "ankara-weather.json");

function stripVolatileFields(payload) {
  const { fetchedAt: _ignored, source: _source, ...rest } = payload;
  return rest;
}

async function main() {
  const district = process.env.ANKARA_DISTRICT || undefined;
  const fresh = await getAnkaraWeather(district);
  const nextPayload = {
    ...fresh,
    source: "github-snapshot",
  };

  let previousPayload = null;
  try {
    const raw = await readFile(OUTPUT_PATH, "utf-8");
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
      `Ankara (${nextPayload.district}) hava durumu verisi değişmedi; dosya korunuyor.`,
    );
    return;
  }

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(nextPayload, null, 2)}\n`, "utf-8");
  console.log(
    `Ankara (${nextPayload.district}) verisi güncellendi -> ${OUTPUT_PATH} (${nextPayload.hourly.length} saatlik kayıt)`,
  );
}

main().catch((error) => {
  console.error("Ankara hava durumu botu başarısız:", error);
  process.exit(1);
});
