import { mkdirSync, writeFileSync } from "node:fs";

// One original joke about office life, a single line. No printer or Monday
// material: the laugh has to come from something fresher. The automation
// angle lands better — the joke is about the worker, not the network.
const LINE = "I automated my job with a script, and now the script has a better performance review than I do.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// Safety margin: 5 chars under the gate.
const MAX_CHARS = 195;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`line length ${LINE.length} outside 1-${MAX_CHARS}`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line has leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
