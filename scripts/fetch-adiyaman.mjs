import { syncCitySnapshot } from "./lib/snapshot-bot.mjs";

async function main() {
  const district = process.env.ADIYAMAN_DISTRICT || undefined;
  await syncCitySnapshot("adiyaman", district);
}

main().catch((error) => {
  console.error("Adıyaman hava durumu botu başarısız:", error);
  process.exit(1);
});
