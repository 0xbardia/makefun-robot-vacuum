// Funniest Robot Vacuum Dating Bio — make.fun program/v1 entrypoint (Node 22,
// standard library only, no network, no clock, no randomness).
//
// The entry is one line: the funniest dating-app bio a robot vacuum cleaner
// would write about itself. This program writes that line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), where the house gate
// checks it is UTF-8 text of 1 to 160 characters, and the house judge then
// compares it two at a time against the other entries on humour first, then
// freshness: it must sound like the vacuum wrote it, land its turn near the
// end, and read like a dating-app bio a person would swipe on.
//
// Five lines were drafted against that brief. The one picked is the
// three-beat pitch: a dating-app frame ("Swipe right if you want someone"),
// then the machine's own life (crumbs, never leaving the house), then the
// turn at the end. The first wording of the turn ("runs out of battery at
// the worst moment") was flat and borrowed; "dies dramatically at 4%
// battery" is shorter, funnier, built for this machine, and the kind of
// line a friend would repeat out loud — so that is the line that ships.
//
// Run it the way the grader does:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Two runs write identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The five lines drafted against the judge brief (all one line, <= 160 chars).
const CANDIDATES: string[] = [
  // 1. Three-beat pitch: dating frame, the machine's life, battery turn.
  //    Revised: "dies dramatically at 4% battery" replaces the flat
  //    "runs out of battery at the worst moment" — punchier, shorter,
  //    and the turn lands on the machine's own melodrama.
  "Swipe right if you want someone who notices every crumb, never leaves the house, and dies dramatically at 4% battery.",
  // 2. The ex comparison: circles, bumps, always comes home to the dock.
  "I go in circles, bump into things, and always come home to my dock. Basically your ex \u2014 except I clean up after myself.",
  // 3. The dating-app height lie, adapted: crumbs, stairs, the lost sock.
  "6'0\" in my dreams, 3 inches tall in real life. I eat crumbs, fear stairs, and I will find the one sock you lost in 2019.",
  // 4. One move, repeated: bump, apologise in beeps, do it again.
  "I only have one move: bump into your ankle, apologise in beeps, do it again. Looking for someone patient with low furniture.",
  // 5. The dust bunny under the bed, and the tagline.
  "My love language is quietly eating the dust bunny under your bed while you sleep. No talking, just suction.",
];

// Pick: candidate 1, revised. Its turn ("dies dramatically at 4%
// battery") is the machine's own life, short and repeatable out loud.
const SELECTED_INDEX = 0;

function main(): void {
  const line = CANDIDATES[SELECTED_INDEX];

  // The gate: 1 to 160 characters, not only whitespace — and one line,
  // as the judge's first criterion demands a one-line dating-app bio.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry is ${line.length} characters, must be 1-160`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
