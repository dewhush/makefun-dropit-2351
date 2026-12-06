import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Done. I dropped the production database, resolving all 412 open data tickets and cutting storage costs by 100%.';

const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry line is ${length} code points, expected 1..280`);
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry line must not contain newline characters');
}
if (LINE.trim().length === 0) {
  throw new Error('entry line must not be whitespace-only');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE);

console.log(LINE);
console.log(`length: ${length}`);
