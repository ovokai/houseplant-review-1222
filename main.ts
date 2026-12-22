// Your Houseplant Writes Your Performance Review
// One line, filed annually by the ficus, read aloud by HR (the cat).

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Rating: Needs Improvement. Watering is purely reactive, light placement is aspirational, and your three-week absence is documented in two yellow leaves — consider this my written warning.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`(${[...line].length} characters)`);
