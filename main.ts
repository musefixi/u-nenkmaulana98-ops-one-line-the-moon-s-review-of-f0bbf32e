import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "4 billion years pulling your seas twice a day, and life finally stared back, then lit itself too bright to see me. 3/5; would orbit again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
