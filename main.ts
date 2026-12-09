// Friday 5 PM Hotfix — one-line commit message entry.
//
// Candidate lines, scored against the published judge brief
// (1. genuine Friday 5 PM hotfix line; 2. sharpness — fewest hard words,
//    what broke + that it is fixed; 3. plausibility in a real log;
//    4. wit drawn from the hour/situation, not a bolted-on pun;
//    5. restraint — no filler, no ticket noise, no exclamation marks):
//
// A. "hotfix: restore checkout after Friday deploy took it down" (58)
//    Solid: names checkout + fixed. "took it down" is wordy; "restore"
//    is weaker than naming the action (revert). Score: good, not sharpest.
// B. "hotfix: revert the 5pm deploy that broke logins" (46)
//    Sharpest by word count and names the hour. But "logins" is a softer
//    break than checkout — less Friday-panic, less clear why it is a 5 PM
//    emergency. Score: very sharp, slightly weaker on what-broke weight.
// C. "hotfix: payments are back — Friday deploy rolled back" (52)
//    "are back" says fixed, but the em dash reads like a headline, not a
//    commit subject; "payments" is vague next to "checkout". Score: middling.
// D. "hotfix: undo today's deploy; checkout works again" (48)
//    Clear and short, but "today's" loses the Friday 5 PM hour entirely and
//    the semicolon is unidiomatic for a subject line. Score: sharp, loses hour.
// E. "hotfix: revert the Friday 5pm deploy that broke checkout" (56) <- PICK
//    Names the fix (revert), the culprit (the Friday 5pm deploy — the hour
//    IS the joke, wit drawn from the situation), and what broke (checkout,
//    the highest-stakes thing to be down at 5 PM on a Friday). Reads exactly
//    like a real subject line a tired engineer would write and a tired
//    engineer would understand at a glance. 56 chars, no filler, no noise.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "hotfix: revert the Friday 5pm deploy that broke checkout";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
