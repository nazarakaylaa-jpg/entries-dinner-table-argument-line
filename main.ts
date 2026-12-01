// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt (ENTRY_OUTPUT overrides the path for local runs).
import { createWriteStream, mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Salting your food before tasting it isn't seasoning, it's filing a complaint against the cook in advance.";

// Competition rules: a single line, 1-180 characters, valid UTF-8.
const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

function validateEntry(line: string): void {
  if (line.length < MIN_LENGTH) {
    throw new Error(
      `Entry is empty: expected ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Entry is too long: ${line.length} characters, max is ${MAX_LENGTH}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line (no line breaks).");
  }
  // Reject broken UTF-8: a lone surrogate or bad sequence changes on round-trip.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("Entry failed UTF-8 round-trip validation.");
  }
}

validateEntry(LINE);

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });

// Stream the entry out so a partial write can never leave a truncated file
// behind silently: any stream error rejects before we report success.
await new Promise<void>((resolve, reject) => {
  const stream = createWriteStream(outPath, { encoding: "utf8" });
  stream.on("error", reject);
  stream.on("finish", resolve);
  stream.end(LINE);
});

// Read the file back and confirm it holds exactly the validated entry:
// a silent truncation or encoding slip must fail the run, not ship.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `Verification failed: ${outPath} holds ${written.length} characters, expected ${LINE.length}.`,
  );
}
