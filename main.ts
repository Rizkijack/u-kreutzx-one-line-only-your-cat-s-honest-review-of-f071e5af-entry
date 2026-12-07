// The cat's honest review of its human, in one line (114 characters).
// Food service, closed doors, the reclaimed laptop-bed, and the 3am
// zoomies policy — filed, as any dissatisfied tenant would, as a
// formal complaint to management. The guard below keeps the review
// inside the competition's 120-character limit if the line is ever
// edited, so a longer draft fails loudly here instead of at grading.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Late food, doors shut in my face, laptop claimed as my bed, and 3am zoomies are my formal complaint to management.";

if ([...REVIEW].length > 120) {
  throw new Error(`review is ${[...REVIEW].length} characters, over the 120 limit`);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const dir: string = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), `${REVIEW}\n`, "utf8");
