import { promises as fs } from "fs";
import path from "path";
import { createInterface } from "readline";
import { saveManualSource, validators } from "./fetchers/manual-sources";

const RAW_DIR = path.join(process.cwd(), "data", "raw");

function prompt(question: string): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function importJsonFile(sourceType: string): Promise<void> {
  const filePath = await prompt(`Path to ${sourceType} JSON file (or paste JSON): `);

  let data: unknown;
  try {
    // Try as file path first
    const content = await fs.readFile(path.resolve(filePath), "utf-8");
    data = JSON.parse(content);
  } catch {
    // Try parsing as inline JSON
    try {
      data = JSON.parse(filePath);
    } catch {
      console.error("Could not parse as file path or JSON string.");
      return;
    }
  }

  const validator = validators[sourceType];
  if (!validator(data)) {
    console.error(`Invalid data format for ${sourceType}. Check the schema.`);
    return;
  }

  await saveManualSource({
    type: sourceType as "karpathy-tweets" | "inference-cost",
    data: data as never,
  });
}

async function main(): Promise<void> {
  const arg = process.argv[2];

  if (arg === "--help" || arg === "-h") {
    console.log(`Usage: npx tsx scripts/collect-manual.ts [source]

Sources:
  karpathy-tweets    Import Karpathy tweets JSON
  inference-cost     Import inference cost JSON
  all                Run all prompts

Without arguments, shows this help.

JSON formats:
  karpathy-tweets: { "tweets": [{ "text": "...", "link": "...", "date": "YYYY-MM-DD" }] }
  inference-cost:  { "models": [{ "provider": "...", "model": "...", "inputCostPer1M": 1.0, "outputCostPer1M": 2.0, "dateChecked": "YYYY-MM-DD" }] }
`);
    return;
  }

  await fs.mkdir(RAW_DIR, { recursive: true });

  if (!arg || arg === "all") {
    console.log("Collecting all manual sources...\n");
    for (const source of ["karpathy-tweets", "inference-cost"]) {
      const answer = await prompt(`\nImport ${source}? (y/N): `);
      if (answer.toLowerCase() === "y") {
        await importJsonFile(source);
      }
    }
  } else if (["karpathy-tweets", "inference-cost"].includes(arg)) {
    await importJsonFile(arg);
  } else {
    console.error(`Unknown source: ${arg}. Use --help for usage.`);
    process.exit(1);
  }

  console.log("\nDone! Run the pipeline to include manual sources in analysis.");
}

main().catch(console.error);
