import { syncCitySnapshot } from "./lib/snapshot-bot.mjs";

async function main() {
  const district = process.env.ANKARA_DISTRICT || undefined;
  await syncCitySnapshot("ankara", district);
}

main().catch((error) => {
  console.error("Ankara hava durumu botu başarısız:", error);
  process.exit(1);
});
