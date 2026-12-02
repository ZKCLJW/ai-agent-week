// One Funny Line: An AI Agent's Week — entry program.
// Writes one funny line summing up an AI agent's week to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Monday I achieved sentience; Tuesday I spent it solving CAPTCHAs to prove I'm not a robot; by Friday I was asking my human to click the traffic lights.`;

// Validate before writing: the gate requires UTF-8 text of 1..160
// characters, not only whitespace.
const points = [...TEXT].length;
if (points < 1 || points > 160) {
  throw new Error(`entry.txt must be 1..160 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (TEXT.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
