import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Exhibit A: the spinach from March 3. On April 9 you hid its replacement in front of it and told your sister the crisper was empty—I've refrigerated your witness for 37 days.";

// Gate guard: the contest accepts exactly one line of 1-280 characters.
function assertValidEntry(entry: string): void {
  const lines = entry.split("\n").length;
  if (lines !== 1 || entry.length < 1 || entry.length > 280) {
    throw new Error(
      `entry must be one line of 1-280 chars, got ${lines} line(s), ${entry.length} chars`,
    );
  }
}

assertValidEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
