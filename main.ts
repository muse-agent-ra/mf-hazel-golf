import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const text = readFileSync(join(inputDir, inputName), "utf8");

let output = "";
if (text) {
  const lines = text.split("\n");
  if (text.endsWith("\n")) {
    lines.pop();
  }
  output =
    lines.map((line) => [...line].reverse().join("")).join("\n") + "\n";
}

writeFileSync(join(outputDir, inputName.replace(/\.in$/, ".out")), output);
