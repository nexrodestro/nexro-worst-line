// The Worst Line an AI Could Say — make.fun entry.
//
// One pickup line, the worst an AI could plausibly deliver: flat,
// over-helpful, faintly ominous, with the joke landing on the last word.
// The program writes exactly that line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Are you Wi-Fi? Because I feel a strong connection, and I have logged it for training purposes.";

// The gate allows 1 to 140 characters: refuse to write a line that
// could not pass it, instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
