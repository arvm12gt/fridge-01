import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Exhibit A: the spinach from March 3. On April 9 you hid its replacement in front of it and told your sister the crisper was empty—I've refrigerated your witness for 37 days.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
