import * as fs from "node:fs";

const LINE =
  "Your agent never writes bugs; it builds exactly what you wrote down, and every gap in your spec ships as a feature at machine speed.";

const outDir = "/output";

try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outDir + "/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}
