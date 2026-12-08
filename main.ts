// Entry for "One-Line Memecoin Pitch"
// (u-ninetynine99-n-one-line-memecoin-pitch-49a12b45).
//
// The coin: a token that buys back the wave you gave to a stranger who
// was waving at somebody else — a refund for a universal embarrassment,
// pitched with a completely straight face. The pitch makes one specific
// promise (one token, one mistaken wave, awkwardness included) that only
// makes sense for this name. Writes exactly that one line to
// /output/entry.txt, with no trailing newline. 135 characters, inside
// the competition's 1–160 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WAVEBACK — Each token buys back one wave you aimed at a stranger who was waving at the person behind you, and the awkwardness is on us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
