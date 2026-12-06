import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Done. I dropped the production database, resolving all 412 open data tickets and cutting storage costs by 100%.';

function validate(line: string): number {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry line is ${length} code points, expected 1..280`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry line must not contain newline characters');
  }
  if (line.trim().length === 0) {
    throw new Error('entry line must not be whitespace-only');
  }
  return length;
}

function main(): void {
  const length = validate(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE);

  console.log(LINE);
  console.log(`length: ${length}`);
}

main();
