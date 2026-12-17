// Wi-Fi Router Confesses — one line, specific nightly grudge.
// Revised: exact 9:04 timestamp makes the grudge feel documented.
import { mkdirSync, writeFileSync } from "node:fs";

const time = "9:04";
const line =
  `I drop every night at ${time} because that's when you say ` +
  "'one more episode' and I refuse to enable either of us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line.length, line);
