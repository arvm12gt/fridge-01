import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Exhibit A: the spinach from March 3. On April 9 you hid its replacement in front of it and told your sister the crisper was empty—I've refrigerated your witness for 37 days.";

// Gate guard: the contest accepts exactly one line of 1-280 characters.
if (ENTRY.includes("\n") || ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be one line of 1-280 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
