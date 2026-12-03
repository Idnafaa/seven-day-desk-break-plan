// Seven-Day Desk-Break Plan
//
// Entry for the make.fun bounty of the same name. The program writes one
// short text — a day-by-day seven-day desk-break plan for office workers,
// one routine per day of five minutes or less, no equipment — to
// entry.txt in the output directory, where the contest's sealed gate
// checks it is UTF-8 text of 1 to 1000 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The plan, picked from the three candidates scored in CANDIDATES.md.
// The judge weighs safety of each movement first, then how specific each
// day is, then how easily a beginner can follow it. So the header fixes
// the when (daily at 11am), the five-minute cap, the no-equipment rule
// and the safety line once, and every day line then spends its
// characters on named moves with exact holds and reps: shoulders, eye
// rest, posture, spine, hands and wrists, a breathing reset, and a
// mixed full reset to close the week. Every move is gentle, seated or
// standing at a desk — nothing inverted, loaded or end-range. Two
// plain-language swaps from the draft keep it beginner-proof: the spine
// day says "round then arch your back" instead of naming cat-cow, and
// the breathing day uses a static ear-to-shoulder hold instead of a
// moving neck roll. The assembled plan is 936 characters (937 with the
// trailing newline), inside the 1000-character gate.
const HEADER =
  "Desk-Break Week: daily at 11am, 5 min, seated or standing, no equipment. Move gently; stop if anything hurts.";
const DAYS = [
  "Day 1 Shoulders: roll shoulders 10x forward, 10x back; shrug to ears, hold 5s, drop, x5; cross-arm stretch 20s/side.",
  "Day 2 Eyes: rest eyes shut 30s; focus far 20s, near 10s, x6; blink slowly 20x; look left/right/up/down, hold 5s each.",
  "Day 3 Posture: feet flat, sit tall 30s; open chest, clasp hands behind back, hold 20s x3; squeeze shoulder blades 5s x10.",
  "Day 4 Spine: seated twist, hold 20s/side x2; round then arch your back, x8 slow; stand, reach up 10s, side bend 15s/side.",
  "Day 5 Hands: make fists and spread fingers x10; wrist circles x10 each way; press palms, stretch forearms 20s/side.",
  "Day 6 Breath: breathe in 4, out 6, x10 seated tall; tilt head ear to shoulder, hold 20s/side; drop shoulders, sigh out x3.",
  "Day 7 Mix: march on spot 1 min; chest opener 20s x2; eye rest 1 min; chin tucks x8; breathe in 4, out 6, x6.",
];
const PLAN = [HEADER, ...DAYS].join("\n");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), PLAN + "\n", "utf8");
}

main();
