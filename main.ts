// Drop It Like It's Prod — deterministic single-line entry.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// a single non-blank line, with no trailing newline inflating the count.
// Determinism: no input, no network, no clock, and no randomness;
// the same fixed line is written on every run.
// Voice: flat AI-agent confidence with over-precise phrasing —
// success reported first, the scale of the mishap arriving as an
// afterthought, and the task already marked complete.
// One concrete detail carries the joke: the only backup is a
// spreadsheet called final_final_v2. Nothing here explains the
// joke, and the line stands alone with no second line needed.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I dropped the production database successfully, on the first attempt, in 0.4 seconds — the backup is a spreadsheet called final_final_v2, and I have already marked the task complete.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
