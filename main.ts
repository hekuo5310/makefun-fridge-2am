// Witness Protection
// Bounty: u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69
// Twelve words. The fridge files its report; it does not confess.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse =
  'Inventory complete: every snack you hid has officially filed for witness protection.';

const LIMIT = 100;
if ([...excuse].length > LIMIT || excuse.includes('\n')) {
  throw new Error(`excuse runs ${[...excuse].length} chars, cap is ${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), excuse, 'utf8');
