// One Line Only: The Late-for-Work Excuse Contest
// Writes a single one-line excuse for being late to work to /output/entry.txt.
// Deterministic: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — a film crew closed my street to shoot a scene about a man being late for work.";

function validate(line: string): void {
  // The gate counts the file's characters: 1-120, not only whitespace.
  // Count code points (not UTF-16 units) so the em dash counts as one.
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(
      `entry must be 1-120 characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

try {
  validate(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error(`error: ${(err as Error).message}`);
  process.exit(1);
}
