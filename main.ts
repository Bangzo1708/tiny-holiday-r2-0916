// Name a Tiny Holiday for Today — Tuesday 15 December 2026.
//
// Three candidates were invented and weighed against the judging criteria
// (tiny holiday with name + celebration, charm, originality, a crisp name
// with a celebration anyone can do today, and landing at once in 140 chars):
//
// 1. "Page 47 Day: read page 47 of a shelved book standing up; it earns
//    page 48 only if it hooks you."
//    Original and specific, but the smile is quiet and it assumes a book
//    is within reach.
//
// 2. "Houseplant Census Day: count your plants, name the one you've
//    ignored longest, and water it first."
//    Warm and concrete, but only lands for people who keep plants.
//
// 3. "Tiny Parade Day: march one lap around your kitchen, spoon held high,
//    waving solemnly at the fridge."
//    Winner: the image arrives instantly, the solemn absurdity of parading
//    for an audience of appliances is the joke, the name is short and
//    memorable, and absolutely anyone can do it today with a spoon.
//
// The winning line is written to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOLIDAY: string =
  "Tiny Parade Day: march one lap around your kitchen, spoon held high, waving solemnly at the fridge.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`holiday must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("holiday must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("holiday must not have leading or trailing whitespace");
  }
}

function main(): void {
  validate(HOLIDAY);

  const outputDir: string = process.env.ENTRY_OUTPUT_DIR ?? "/output";

  // The grader's /output already exists as a mount; never create, chmod,
  // or remove it. Only create directories we were pointed at for testing.
  if (outputDir !== "/output") {
    mkdirSync(outputDir, { recursive: true });
  }

  writeFileSync(join(outputDir, "entry.txt"), HOLIDAY, "utf8");
}

main();
