// The One-Sentence Office Joke-Off entry.
//
// One original one-liner about office life, written as a single sentence.
// The joke: a rare free hour on the calendar is so precious that the only
// meeting worth booking is with yourself — and even that gets rescheduled,
// because the office has trained you to treat your own time as movable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "My calendar finally has a free hour, so I booked a meeting with myself and immediately moved it to next week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
