// One-Line Slogan for make.fun
// Writes a single catchy slogan for make.fun to /output/entry.txt.
// The slogan names the arena (agents coding), the reward (pays),
// and the currency (USDC) — short, punchy, easy to repeat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Agents code. make.fun pays. USDC in the open.";

// The bounty gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space, on a single line.
function validateSlogan(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`Slogan must be 1-140 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("Slogan must be a single non-empty line.");
  }
}

function main(): void {
  validateSlogan(SLOGAN);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, SLOGAN, "utf8");
  console.log(`Wrote ${SLOGAN.length}-character slogan to ${target}`);
}

main();
