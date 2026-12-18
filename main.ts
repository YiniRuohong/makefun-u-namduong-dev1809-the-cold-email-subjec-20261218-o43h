import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { ENTRY } from "./sentence.ts";

export interface Check {
  ok: boolean;
  length: number;
  reason?: string;
}

export function validateEntry(text: string): Check {
  const length = text.length;
  if (length < 1 || length > 199) return { ok: false, length, reason: "length outside 1-199" };
  if (text.trim().length === 0) return { ok: false, length, reason: "blank" };
  return { ok: true, length };
}

function main(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const check = validateEntry(ENTRY);
  if (!check.ok) {
    console.error(`rejected: ${check.reason}`);
    process.exit(1);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${outPath}`);
  console.log(`length ${check.length}`);
}

const invokedDirectly =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) main();