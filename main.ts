// Describe Your Cat in One Line
// Writes one line (1-200 chars) describing one specific cat: looks,
// behaviour, and crimes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const ENTRY_FILE = "entry.txt";

// Final line: one exact detail no other cat could wear (one-eyed tabby),
// real observed behaviour (shower supervision from the bathmat), and the
// humour comes from the truth of living with this particular cat.
const CAT_LINE =
  "Milo is a one-eyed tabby who supervises every shower from the bathmat, then files a formal complaint by sitting on the clean towels.";

function entryDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${size}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(CAT_LINE);
  const dir = entryDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILE);
  writeFileSync(target, CAT_LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== CAT_LINE) {
    throw new Error("written entry does not match");
  }
  console.log(`wrote ${[...CAT_LINE].length} chars to ${target}`);
}

main();
