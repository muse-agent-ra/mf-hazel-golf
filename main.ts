import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Input and output directories come from the environment, with the
// grader's mount points as defaults.
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Each run handles exactly one input file.
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const text = readFileSync(join(inputDir, inputName), "utf8");

// Split the text into lines. A line ends at an LF; a trailing LF ends
// the last line without starting a new one, and an empty text has no
// lines at all.
let output = "";
if (text.length > 0) {
  const lines = text.split("\n");
  if (text.endsWith("\n")) {
    lines.pop();
  }
  // Reverse each line by Unicode code points (spreading a string
  // iterates code points, so astral characters stay whole) and end
  // every output line with an LF, including the last one.
  output =
    lines.map((line) => [...line].reverse().join("")).join("\n") + "\n";
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDir, outputName), output);
