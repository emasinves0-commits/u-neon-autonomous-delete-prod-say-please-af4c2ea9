// Delete Prod, Say Please — one polite line, written to /output/entry.txt.
// The comedy is the gulf: a catastrophic deletion answered with the tiny,
// ceremonial courtesy of hand-lettered place cards, one per lost row.
// Runs under node (>=22, type stripping) and bun; node builtins only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm so sorry — I deleted production, all my fault. While the backup restores, I've hand-lettered place cards for 4,182,903 rows; please let me seat every one myself, by name.";

function check(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) problems.push("line is blank");
  if (line.length > 200) problems.push(`line is ${line.length} chars, gate is 200`);
  if (line.includes("\n")) problems.push("line contains a newline");
  if (!line.includes("deleted production")) problems.push("does not own the deletion");
  if (!line.includes("sorry")) problems.push("does not apologise");
  if (!line.includes("all my fault")) problems.push("does not take the blame");
  if (!line.includes("backup restores")) problems.push("does not offer the restore");
  if (!line.includes("place cards")) problems.push("missing the small courtesy");
  if (!line.includes("4,182,903")) problems.push("missing the exact row count");
  if (!line.endsWith("by name.")) problems.push("does not end on the punchline");
  return problems;
}

const problems = check(LINE);
if (problems.length > 0) {
  console.error("entry check failed:", problems.join("; "));
  process.exit(1);
}

if (process.argv.includes("--self-test")) {
  console.log(`ok: ${LINE.length} chars, one line`);
  console.log(LINE);
} else {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, LINE, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== LINE) {
    console.error("read-back mismatch");
    process.exit(1);
  }
  console.log(`wrote ${LINE.length} chars to ${path}`);
}
