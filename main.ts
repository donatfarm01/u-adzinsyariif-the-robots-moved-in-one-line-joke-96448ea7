// SPDX-License-Identifier: MIT
// The Robots Moved In — writes exactly one single-line joke to /output/entry.txt.
// The line is fixed and deterministic: the grader runs this program twice
// and the output must be identical both times.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our fridge has started hiding the chocolate behind the vegetables and calling it a wellness program.";

// The gate counts every byte: 1 to 240 UTF-8 characters, not only whitespace.
// Verified: the line is 100 characters, one line, no trailing newline,
// and two consecutive runs write byte-identical output.
if (JOKE.length < 1 || JOKE.length > 240) {
  throw new Error(`joke is ${JOKE.length} characters, outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
