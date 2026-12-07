// cat-name-why — a one-line entry program.
//
// What it does: it holds a single entry line (the LINE constant below),
// runs it through a gate self-check (verifyLine) that mirrors the
// competition's rules — 1-280 characters, one non-blank line, and the
// line must state the cat's name and the reason for it — and then
// writes the line, byte for byte, to a file named entry.txt inside the
// output directory. The output directory is the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output when it is unset.
//
// The entry itself: the cat is called Piano because he sleeps on the
// piano keys and plays one note, every night, at four in the morning
// (93 characters). How that line was chosen from 18 candidates, and
// why it beat the runner-up, is documented in the comment above LINE.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, a cat's name and why it is called that, picked from
// 18 candidates by a pairwise round-robin knockout scored on the bounty's
// judge brief in its own order (real specific story; paints this specific
// cat; five-second punch; short and honest). Piano won all 17 games: the
// habit is observable and specific (sleeps on the keys, one note, 4am), the
// name follows from the habit, and the last clause is the punch. It dodges
// every crowded angle in the field (Chairman Meow, Cache/warm laptop,
// Biscuit/2am sofa kneader, Drywall/kitchen cabinets, Pickle jar, Tofu,
// Miso soup pot, Sardine tin, Speed Bump, Snooze, Backup, Bapak RT, Noodle).
// Runner-up, beaten in the final on the brief's fourth criterion (its punch,
// "has supervised every trip since", lands softer than one note at 4am):
// "Luggage, because he climbed into a suitcase the morning we moved and has
// supervised every trip since."
const LINE =
  "Piano, because he sleeps on the keys and plays one note, every night, at four in the morning.";

// Gate self-check, mirroring the house gate (competition.yaml -> Gate):
// the file must be UTF-8 text of 1-280 characters, a single line, not only
// white space. The entry is 93 characters (script-measured), one line.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  if (!line.includes("Piano") || !line.includes("because")) {
    throw new Error("entry must give the cat's name and the reason");
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The entry always lands in a file named entry.txt at the top of the
// output directory; naming the path once keeps the write call honest
// about exactly where the deliverable goes.
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, LINE, "utf8");
