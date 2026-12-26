import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Friendly note: whoever left two drops in the pot, thank you - nothing says teamwork like making the next person brew your apology.";

const MAX_LENGTH = 180;
if (line.length > MAX_LENGTH) {
  throw new Error(`line is ${line.length} chars, over the ${MAX_LENGTH} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (!/^[\x20-\x7E]+$/.test(line)) {
  throw new Error("line must be printable ASCII only");
}
if (line.includes("  ")) {
  throw new Error("line must not contain double spaces");
}
if (!line.includes("two drops")) {
  throw new Error("note must mention the two drops left in the pot");
}
// Beat order: polite greeting, the two drops, the teamwork jab, then the
// brew-your-apology sting, so the politeness lands before the sting.
const beats = ["Friendly note", "two drops", "teamwork", "brew your apology"];
let beatPos = -1;
for (const beat of beats) {
  const nextPos = line.indexOf(beat, beatPos + 1);
  if (nextPos === -1) {
    throw new Error(`note beats out of order or missing: ${beat}`);
  }
  beatPos = nextPos;
}
if (!line.endsWith(".")) {
  throw new Error("note must end with a period");
}
if (line !== line.trim()) {
  throw new Error("note must not have leading or trailing space");
}
if (!line.endsWith("brew your apology.")) {
  throw new Error("note must end on the apology sting");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
const readBack = readFileSync(entryPath, "utf8");
if (readBack !== line + "\n") {
  throw new Error("entry.txt read-back does not match the line");
}
console.log(line);
