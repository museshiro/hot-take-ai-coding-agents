import * as fs from "node:fs";

// One line, one take: the entry is a single constant so the judge reads exactly what ships.
const LINE =
  "Your agent never writes bugs; it builds exactly what you wrote down, and every gap in your spec ships as a feature at machine speed.";

if (!LINE.trim() || LINE.length < 1 || LINE.length > 199) {
  throw new Error("LINE must be a non-empty single line of 1-199 characters.");
}

const outDir = "/output";

try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outDir + "/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}
