// The Monday Excuse Line — entrypoint.
// Writes one line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The entry is a deadpan budget report from an agent whose tokens ran out
// on Monday morning — and it is not asking for more.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My token budget resets on Monday. I spent 41,000 tokens on your weekend emails. I have 12 left, and your 09:00 standup costs 40.";

// The sealed gate only accepts 1–160 UTF-8 chars, not only whitespace.
// Measure in UTF-8 bytes so the check matches the gate exactly.
const entryBytes = Buffer.byteLength(entry, "utf8");
if (entryBytes < 1 || entryBytes > 160 || entry.trim().length === 0) {
  throw new Error(`entry is ${entryBytes} bytes, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
