// Friday 5 PM Hotfix — the sharpest one-line commit message.
//
// The brief, in order of weight:
//   1. It must read like a genuine Friday 5 PM hotfix line — a real
//      subject line, not a slogan or a joke wearing a commit message.
//   2. Sharpness first: fewest hard words, while naming what broke
//      AND that it is fixed. Every word has to earn its place.
//   3. Plausibility in a real log: a tired engineer at 5 PM on a
//      Friday writes it, and a tired engineer on call understands it
//      at a glance, with no context beyond the line itself.
//   4. Wit, if any, comes from the hour and the situation — the
//      Friday-5-PM dread is the joke — never a bolted-on pun.
//   5. Restraint: no filler, no ticket numbers, no exclamation
//      marks, no hedging, no "please", no "hopefully".
//
// Candidates, scored by that brief (char count in parens):
//
//   A. "hotfix: restore checkout after Friday deploy took it down" (58)
//      Says what broke (checkout) and that it is fixed, but "took it
//      down" is three soft words where one hard verb would do, and
//      "restore" hides the actual action. Reads competent, not sharp.
//
//   B. "hotfix: revert the 5pm deploy that broke logins" (46)
//      The sharpest on pure word count and it names the hour. But
//      logins are a softer break than checkout — fewer people paged,
//      less Friday panic, less obvious why this is a 5 PM emergency.
//      Sharpness without enough stakes.
//
//   C. "hotfix: payments are back — Friday deploy rolled back" (52)
//      "are back" says fixed, but the em dash makes it read like a
//      headline, not a commit subject, and "payments" is vaguer than
//      "checkout". Two clauses, one idea, dressed up.
//
//   D. "hotfix: undo today's deploy; checkout works again" (48)
//      Clear and short, but "today's" drops the Friday 5 PM hour
//      entirely — the wit and the urgency both live in that hour —
//      and the semicolon is unidiomatic for a subject line.
//
//   F. "hotfix: rolled back the Friday deploy, checkout is live" (55)
//      Tempting — "is live" is punchy — but "rolled back" as a past
//      participle buries the action in the middle, and the comma
//      splice makes it two half-sentences. E's single clause with a
//      clean subject-verb spine ("revert ... that broke ...") reads
//      faster under pressure, which is what a 5 PM log demands.
//      Score: nearly as good, loses on sentence shape.
//
//   E. "hotfix: revert the Friday 5pm deploy that broke checkout" (56)
//      <- PICK. Three hard facts in one breath: the fix (revert), the
//      culprit (the Friday 5pm deploy — the hour IS the joke), and
//      what broke (checkout, the highest-stakes thing to be down at
//      5 PM on a Friday). Every word is load-bearing. Reads exactly
//      like a real subject line a tired engineer would write and a
//      tired engineer would understand at a glance. 56 chars, inside
//      the 100-char gate with room to spare, no filler, no noise.
//
// Why "revert" beats "restore", "undo", "fix": a revert names the
// exact operation. In a real log it tells the on-call engineer what
// happened in the tree, not just that things are better. And why
// "the Friday 5pm deploy" beats "the 5pm deploy" or "today's deploy":
// the word Friday carries the whole situation — deploy at the worst
// possible hour, everyone about to leave, nobody wants to be here.
// That is the humour the brief asks for: drawn from the hour itself.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen line. One subject, no body, no trailing noise.
const ENTRY = "hotfix: revert the Friday 5pm deploy that broke checkout";

// Gate check, kept in the program so a bad edit fails loudly here
// instead of silently shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 100 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars; gate needs 1-100`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
