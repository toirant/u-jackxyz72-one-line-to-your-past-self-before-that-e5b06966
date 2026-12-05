// One Line to Your Past Self Before That Trade — entry program.
//
// The entry is a single line addressed to the entrant's past self, moments
// before one specific trade: the 10x leveraged BTC long that liquidated
// overnight. It names the exact trade (10x long, $97,400 entry), the exact
// outcome (a wick to $94,100 by 3 a.m.), and the exact consequence that
// makes it sting (rent due Tuesday). A warning this concrete is the kind
// that would actually have stopped the trade — not generic advice, but a
// fact the past self did not know yet, delivered as one breathless sentence
// so the past self hears the whole disaster before clicking Buy.
//
// The sealed gate allows 1-280 UTF-8 characters, not only whitespace, so
// this program validates the line against that gate before writing it and
// fails loudly instead of handing the scorer an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't open that 10x BTC long at $97,400 — it wicks to $94,100 by 3 a.m., liquidates you, and rent is due Tuesday.";

// The gate: one line, 1-280 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Entry line must be 1-280 characters, got ${LINE.length}`);
}
if (!/\S/.test(LINE)) {
  throw new Error("Entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be exactly one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Create the output directory if it is missing; never remove it — the
// grader mounts it and runs this program as an unprivileged user.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote entry (${LINE.length} chars): ${LINE}`);
