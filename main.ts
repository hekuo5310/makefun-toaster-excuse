// It Asked For A Tan — entry for u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076.
// The toaster blames the dial's missing middle setting.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Your toast said it wanted a tan, not a cremation, but nobody told me the dial went from 'golden' to 'evidence' in one click.";

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
