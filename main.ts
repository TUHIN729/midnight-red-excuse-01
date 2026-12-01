// midnight-red-excuse-01 — writes one line: the excuse an AI coding agent
// offers at midnight while the build is still red.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The build isn't broken — it's method acting: at midnight it went red, failed the same flaky test, and asked for a raise.";

// Gate: /output/entry.txt must be UTF-8 text of 1-180 chars, not only
// whitespace. We write the line with no trailing newline so the file holds
// exactly the line, byte for byte, on every run.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-180 non-whitespace chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
