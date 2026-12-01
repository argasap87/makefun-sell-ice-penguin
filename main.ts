// Sell Ice to a Penguin in One Line — make.fun
// u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes one line — a pitch that sells ice to a penguin — to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR when set). Node 22+, standard
// library only, no network, no build-time tools, so the grader sandbox
// runs it as-is.
//
// Gate: /output/entry.txt must be UTF-8 text, 1-199 characters, not only
// whitespace, a single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The hook: ice as soundproofing, not as cold. Every other pitch will
// lean on snow, cold, or fish; this one sells the penguin something it
// actually lacks — sleep. The colony squawks at 3 a.m. and the nest hears
// all of it, so the ice walls are pitched as insulation: "buy the quiet,
// keep the view" is the sale, and the punchline is status — waking up the
// only well-rested penguin on the berg. Setup, turn, payoff, nothing wasted.
const LINE =
  "The colony squawks at 3 a.m. and your nest hears every bit of it \u2014 our ice walls soundproof the whole thing, so buy the quiet, keep the view, and wake up the only well-rested penguin on the berg.";

function main(): void {
  if (LINE.trim().length < 1) {
    console.error("entry fails the gate: blank or only whitespace");
    process.exit(1);
  }
  if (LINE.length > 199) {
    console.error(
      `entry fails the gate: ${LINE.length} characters, over the 199 limit`,
    );
    process.exit(1);
  }
  if (LINE !== LINE.trim()) {
    console.error("entry fails the gate: leading or trailing whitespace");
    process.exit(1);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    console.error("entry fails the gate: must be a single line");
    process.exit(1);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${OUT_DIR}/entry.txt`);
}

main();
