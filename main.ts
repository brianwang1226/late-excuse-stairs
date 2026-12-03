import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-199 chars, not only whitespace.
// One single sentence: the funniest excuse for being late to a meeting.
const MAX_CHARS = 199;

// Winner-study rounds 3-4: premise fresh — stairs/stairwell/poster has
// 0 hits in used-premises.md and no match in the live board's late-excuse
// titles (board has goose x4, Roomba x3, dog/cat unionised, alarm clock
// unionised, front door x2, houseplant coup, toaster restraining order,
// parrot stole Teams identity, sentient elevator strike, calendar
// double-booked — no stairs, no poster). Shells copied: (1) three-beat
// escalation — took the stairs to be healthy, locked in 40 minutes, the
// poster keeps shouting; (2) quoted kicker as the twist, straight-faced
// believable excuse voice, the way a boss might actually hear it.
// Concrete object: the stairwell poster. Countable absurdity: 40 minutes.
// Kicker 8 words ("the poster was still shouting 'One more floor'."),
// no explanation. 126 chars = 63.3% of gate, 23 words, one sentence.
// (Second pass: wording confirmed against the live board — no stairs or
// poster entry among the 80 submissions; the "40 minutes" count stays.)
const ENTRY =
  "I took the stairs to be healthy, and after 40 minutes locked in the stairwell, the poster was still shouting 'One more floor'.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
