// Rejected Olympic Sports — entry program (Node 22, stdlib only).
// Writes one funny single-line rejected Olympic sport to /output/entry.txt.
// The line: a made-up event that sounds like a real broadcast, with the
// twist landing before the line ends — synchronized queue-jumping, where
// the gold goes to whoever reaches the till without making eye contact.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Synchronized queue-jumping: four athletes, one supermarket checkout, gold for whoever reaches the till without making eye contact.";

// The gate counts characters (1–200), so write the line exactly, with no
// trailing newline and no extra whitespace.
function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");

  // Read the file back and verify what was written is exactly the line:
  // one line, inside the 1–200 character gate, nothing else.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("entry.txt does not match the entry line");
  }
  if (written.length < 1 || written.length > 200) {
    throw new Error(`entry length ${written.length} outside the 1–200 gate`);
  }
  console.log(`wrote ${written.length} chars to ${outPath}`);
}

main();
