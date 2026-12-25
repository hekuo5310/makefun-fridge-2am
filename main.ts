// Witness Protection — entry for u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.
// Twelve words; the fridge reports, it does not confess.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Inventory complete: every snack you hid has officially filed for witness protection.';

const cap = 100;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
