import { promises as fs } from "fs";
import path from "path";
import type {
  KarpathyTweetsData,
  CeoTweetsData,
  InferenceCostData,
  NormieIndexData,
  DoomerRatioData,
} from "../../src/lib/types";

const RAW_DIR = path.join(process.cwd(), "data", "raw");

type ManualSource =
  | { type: "karpathy-tweets"; data: KarpathyTweetsData }
  | { type: "ceo-tweets"; data: CeoTweetsData }
  | { type: "inference-cost"; data: InferenceCostData }
  | { type: "normie-index"; data: NormieIndexData }
  | { type: "doomer-ratio"; data: DoomerRatioData };

function validateKarpathyTweets(data: unknown): data is KarpathyTweetsData {
  const d = data as KarpathyTweetsData;
  return (
    Array.isArray(d?.tweets) &&
    d.tweets.every(
      (t) => typeof t.text === "string" && typeof t.link === "string" && typeof t.date === "string"
    )
  );
}

function validateCeoTweets(data: unknown): data is CeoTweetsData {
  const d = data as CeoTweetsData;
  return (
    Array.isArray(d?.tweets) &&
    d.tweets.every(
      (t) =>
        typeof t.text === "string" &&
        typeof t.author === "string" &&
        typeof t.link === "string" &&
        typeof t.date === "string"
    )
  );
}

function validateInferenceCost(data: unknown): data is InferenceCostData {
  const d = data as InferenceCostData;
  return (
    Array.isArray(d?.models) &&
    d.models.every(
      (m) =>
        typeof m.provider === "string" &&
        typeof m.model === "string" &&
        typeof m.inputCostPer1M === "number" &&
        typeof m.outputCostPer1M === "number" &&
        typeof m.dateChecked === "string"
    )
  );
}

function validateNormieIndex(data: unknown): data is NormieIndexData {
  const d = data as NormieIndexData;
  return (
    typeof d?.score === "number" &&
    d.score >= 0 &&
    d.score <= 100 &&
    typeof d?.reasoning === "string" &&
    typeof d?.date === "string"
  );
}

function validateDoomerRatio(data: unknown): data is DoomerRatioData {
  const d = data as DoomerRatioData;
  return (
    typeof d?.doomerPercent === "number" &&
    typeof d?.builderPercent === "number" &&
    typeof d?.sampleSize === "number" &&
    typeof d?.reasoning === "string" &&
    typeof d?.date === "string"
  );
}

const validators: Record<string, (data: unknown) => boolean> = {
  "karpathy-tweets": validateKarpathyTweets,
  "ceo-tweets": validateCeoTweets,
  "inference-cost": validateInferenceCost,
  "normie-index": validateNormieIndex,
  "doomer-ratio": validateDoomerRatio,
};

export async function saveManualSource(source: ManualSource): Promise<void> {
  const validator = validators[source.type];
  if (!validator(source.data)) {
    throw new Error(`Invalid data format for ${source.type}`);
  }

  // Ensure fetchedAt is set
  if (!source.data.fetchedAt) {
    source.data.fetchedAt = new Date().toISOString();
  }

  await fs.mkdir(RAW_DIR, { recursive: true });
  const filePath = path.join(RAW_DIR, `${source.type}.json`);
  await fs.writeFile(filePath, JSON.stringify(source.data, null, 2));
  console.log(`Saved ${source.type} to ${filePath}`);
}

export { validators };
