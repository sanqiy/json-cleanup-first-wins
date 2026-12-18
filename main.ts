// Writes the judged program (below) to /output/entry.txt; the gate caps
// entry.txt at 1000 characters. MAKEFUN_OUTPUT_DIR overrides /output
// for local runs. The same program is shipped as solution.mjs so it can
// be run directly:  echo '[{"id":2},{"id":1}]' | node solution.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = "// JSON Cleanup Sprint - Node 22, standard library only.\n// Reads a JSON array of objects from stdin, keeps the first record\n// for each id, sorts by ascending numeric id, writes JSON to stdout.\nimport { readFileSync } from \"node:fs\";\n\nconst records = JSON.parse(readFileSync(0, \"utf8\"));\n\n// One pass, O(n): the Map remembers ids already kept, so the first\n// record for an id wins and later duplicates drop, whatever data\n// they carry. SameValueZero keys make -0 and 0 the same id.\n// Records are never touched, so every field is preserved.\nconst firstById = new Map();\nfor (const record of records) {\n  if (!firstById.has(record.id)) firstById.set(record.id, record);\n}\n\n// Compare, don't subtract: a.id - b.id can overflow the safe-integer\n// range near +/-2^53, but < and > stay exact, and negatives sort\n// numerically (-10 before -2), not lexically.\nconst sorted = [...firstById.values()].sort(\n  (a, b) => (a.id > b.id) - (a.id < b.id),\n);\n\nprocess.stdout.write(JSON.stringify(sorted));\n";

if (program.length > 1000) throw new Error(`entry is ${program.length} chars, cap is 1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program, "utf8");
console.log(`wrote ${program.length}-character program to entry.txt`);
