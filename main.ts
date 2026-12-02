import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Aries: the stars promise you a calm on-call after Friday's deploy; your pager has read the same horoscope and taken it as a dare.";

function validateEntry(text: string): void {
  if (text.includes("\n") || text.includes("\r") || text.trim() !== text) {
    throw new Error("entry must be a single trimmed line");
  }
  if (text.length === 0 || text.length > 150 || text.length + 1 > 159) {
    throw new Error("entry must fit the 1-159 character gate with its newline");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
}

validateEntry(line);

function writeEntry(text: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
}

writeEntry(line);
