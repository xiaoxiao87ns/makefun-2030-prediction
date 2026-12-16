import * as fs from 'node:fs';
import * as path from 'node:path';

// Final one-liner (see docs/candidates.md for the selection and revision round).
const LINE =
  'By 2030, your fridge will gossip about your midnight snacks and judge your life choices.';

// Gate guard: 1-160 characters, single line, not all whitespace.
function assertValid(line: string): void {
  if (line.trim().length === 0) {
    throw new Error('entry must not be all whitespace');
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry length ${line.length} outside 1-160 characters`);
  }
}

assertValid(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
