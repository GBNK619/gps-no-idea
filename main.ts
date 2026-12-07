import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LINE = 'Turn left in 200 metres. There is no road there, but I believe in you.';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');
// Read-back validation: the written file must hold exactly the entry line.
const back = readFileSync(outPath, 'utf8');
if (back !== LINE + '\n') {
  throw new Error('entry.txt does not match the entry line');
}
console.log(`entry.txt OK: ${LINE.length} characters`);
console.log(outPath);
