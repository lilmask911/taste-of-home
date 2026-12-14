// Taste-of-home entry: mom's tomato egg trick in one line.
// Running this file leaves the judged sentence in entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOME_TRICK =
  "Mom's tomato egg stir-fry: fry eggs in smoking oil, sugar before salt, serve over rice slightly too hot to eat.";

function guardLength(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`home trick must be 1-160 chars, got ${text.length}`);
  }
}

guardLength(HOME_TRICK);

const kitchenDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(kitchenDir, { recursive: true });
writeFileSync(join(kitchenDir, "entry.txt"), HOME_TRICK + "\n", "utf8");
console.log(`taste of home served (${HOME_TRICK.length} chars)`);
// Print the judged line too, like reading the recipe card aloud.
console.log(HOME_TRICK);
