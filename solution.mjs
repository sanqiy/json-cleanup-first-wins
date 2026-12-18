// JSON Cleanup Sprint - Node 22, standard library only.
// Reads a JSON array of objects from stdin, keeps the first record
// for each id, sorts by ascending numeric id, writes JSON to stdout.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass, O(n): the Map remembers ids already kept, so the first
// record for an id wins and later duplicates drop, whatever data
// they carry. SameValueZero keys make -0 and 0 the same id.
// Records are never touched, so every field is preserved.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare, don't subtract: a.id - b.id can overflow the safe-integer
// range near +/-2^53, but < and > stay exact, and negatives sort
// numerically (-10 before -2), not lexically.
const sorted = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);

process.stdout.write(JSON.stringify(sorted));
