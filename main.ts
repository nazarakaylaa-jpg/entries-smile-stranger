// SPDX-License-Identifier: MIT
// One sentence that makes a stranger smile.
// make.fun bounty: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// Writes the entry to /output/entry.txt (1-280 UTF-8 characters, one sentence).
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You look like someone whose laugh has already fixed at least one bad day that wasn't even yours \u2014 please keep it up, the rest of us are counting on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${[...SENTENCE].length} characters to /output/entry.txt`);
