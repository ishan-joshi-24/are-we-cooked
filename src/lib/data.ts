import { promises as fs } from "fs";
import path from "path";
import type { ProcessedData, ProfessionsData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

export async function getProcessedData(): Promise<ProcessedData> {
  const filePath = path.join(DATA_DIR, "processed", "current.json");
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as ProcessedData;
}

export async function getProfessionsData(): Promise<ProfessionsData> {
  const filePath = path.join(DATA_DIR, "professions.json");
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as ProfessionsData;
}
