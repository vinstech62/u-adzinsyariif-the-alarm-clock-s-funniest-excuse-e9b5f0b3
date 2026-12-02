import fs from "fs";
import path from "path";

const line = "I overslept too \u2014 I stayed up all night watching you sleep.";

if (line.length < 1 || line.length > 100 || line.trim().length === 0) {
  throw new Error("entry line must be 1-100 non-blank characters");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = path.join(path.sep, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
