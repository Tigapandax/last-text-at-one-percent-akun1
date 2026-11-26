import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Text at One Percent — the final text a dying phone sends at 1% battery.
// The phone's own voice: one last favour on its way out, then a goodbye to the charger.
const line =
  "1%. I'm deleting your browser history on my way out. You're welcome. Tell my charger it was never about the cable.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
