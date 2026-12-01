// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt (ENTRY_OUTPUT overrides the path for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Salting your food before tasting it isn't seasoning, it's filing a complaint against the cook in advance.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
