import { promises as fs } from "fs";
import path from "path";
import { fetchAllSources } from "./fetch-sources";
import { analyzeSubIndices, analyzeProfessions, loadRawData, loadPreviousData } from "./analyze";

const DATA_DIR = path.join(process.cwd(), "data");

async function run() {
  console.log("🔥 Are We Cooked? — Daily Pipeline\n");
  console.log(`Date: ${new Date().toISOString()}\n`);

  // Step 1: Fetch all data sources
  console.log("Step 1: Fetching data sources...");
  const fetchResults = await fetchAllSources();
  const successCount = fetchResults.filter((r) => r.success).length;
  console.log(`\n  ${successCount}/${fetchResults.length} sources fetched\n`);

  if (successCount === 0) {
    console.error("No data sources available. Aborting.");
    process.exit(1);
  }

  // Step 2: Load raw data and previous scores
  console.log("Step 2: Loading data...");
  const rawData = await loadRawData();
  const { processed: previousProcessed, professions: previousProfessions } =
    await loadPreviousData();

  // Step 3: Claude analysis — sub-indices
  console.log("\nStep 3: Analyzing sub-indices...");
  const processedData = await analyzeSubIndices(rawData, previousProcessed);
  console.log(
    `  Overall score: ${processedData.overall.score} (${processedData.overall.threatLevel})`
  );

  // Step 4: Claude analysis — professions
  console.log("\nStep 4: Analyzing professions...");
  const professionsData = await analyzeProfessions(
    rawData,
    processedData,
    previousProfessions
  );
  console.log(`  Scored ${professionsData.professions.length} professions`);

  // Step 5: Save results
  console.log("\nStep 5: Saving results...");

  // Save current.json
  const currentPath = path.join(DATA_DIR, "processed", "current.json");
  await fs.writeFile(currentPath, JSON.stringify(processedData, null, 2));
  console.log(`  ✓ ${currentPath}`);

  // Save daily history
  const historyDir = path.join(DATA_DIR, "processed", "history");
  await fs.mkdir(historyDir, { recursive: true });
  const historyPath = path.join(historyDir, `${processedData.date}.json`);
  await fs.writeFile(historyPath, JSON.stringify(processedData, null, 2));
  console.log(`  ✓ ${historyPath}`);

  // Save professions
  const professionsPath = path.join(DATA_DIR, "professions.json");
  await fs.writeFile(professionsPath, JSON.stringify(professionsData, null, 2));
  console.log(`  ✓ ${professionsPath}`);

  console.log("\n✅ Pipeline complete!");
  console.log(
    `   Overall Cooked: ${processedData.overall.score}/100 — ${processedData.overall.threatLevel}`
  );
}

run().catch((err) => {
  console.error("\n❌ Pipeline failed:", err);
  process.exit(1);
});
