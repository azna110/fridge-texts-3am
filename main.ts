import { mkdirSync, writeFileSync } from "node:fs";

// The fridge as a dry, slightly needy texter: it has watched the owner
// shuffle in, socks on cold tile, and open the door again and again at
// 3am, hoping new food has somehow spawned since the last visit.
const line =
  "3am. Fourth visit, socks on cold tile, still hoping new food spawned. It hasn't — just one sad cheese slice, a judging pickle jar, and me.";

// Gate: 1-160 characters, not only whitespace.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry is ${line.length} characters, outside 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
