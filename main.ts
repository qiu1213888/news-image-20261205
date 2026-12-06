// news-image-20261205: one image summing up Saturday 5 December 2026.
// Node 22, standard library only. Copies the image beside this file to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
// No network, no randomness, no clock: every run writes the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

// Fail loudly (non-zero exit) if the picture breaks the gate's limits,
// so a bad image never ships silently.
const bytes = readFileSync(source);
const MAX_BYTES = 1048576;
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_SIG.every((v, i) => bytes[i] === v) || bytes.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png is not a PNG');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
// Read the copy back and compare it with the source byte for byte, so a
// truncated or otherwise bad copy fails loudly instead of shipping.
const written = readFileSync(dest);
if (written.length !== bytes.length || !written.equals(bytes)) {
  throw new Error(`copy to ${dest} does not match entry.png byte for byte`);
}
console.log(`wrote ${dest} (${bytes.length} bytes, ${width}x${height}, verified)`);
