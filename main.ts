// Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe — make.fun text entry.
// Writes the entry text to /output/entry.txt (OUTPUT_PATH overrides),
// and best-effort beside this script too.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TEXT = "Santal at the Kitchen Table (beginner, inspired by Santal 33's public notes)\n100 g batch, weighed straight into the bottle:\nPerfumer's alcohol 85.8 g; sandalwood oil 4.5 g; Atlas cedarwood 2.5 g; Iso E Super 3.5 g; ambroxan crystals 1.2 g; papyrus (cyperus) oil 0.9 g; cardamom oil 0.6 g; iris butter 0.4 g; violet leaf absolute 0.2 g; leather accord 0.4 g.\nSteps: stir the ambroxan into the alcohol in a warm water bath until dissolved, then add the rest, cap, and shake for a minute. Cure 14 days in a dark cupboard, shaking once a day; the cardamom softens and the sandalwood turns creamy.\nPatch-test warning: put one drop inside your elbow and wait 24 hours before wearing; stop if it itches or reddens, keep off broken skin and away from flames.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(TEXT);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, TEXT + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, TEXT + "\n", "utf8");
  } catch {
    // Best effort only; the /output copy above is the deliverable.
  }
  console.log(TEXT);
  console.log(`(${TEXT.length} characters)`);
}

main();
