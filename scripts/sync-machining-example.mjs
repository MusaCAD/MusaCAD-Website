// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (C) 2026 Pranay Kiran
// Run npm run render in the wiki first. Copy its engine-plotted example to this site.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

const wiki = resolve(process.argv[2] ?? '../musacad_wiki');
const output = resolve('public/examples');
const manifest = JSON.parse(readFileSync(join(wiki, 'src/data/rendered.json'), 'utf8'));
const example = manifest['bearing-housing'];
if (example?.engine !== '0.10.0') {
  throw new Error('Render the bearing housing with Musa CAD 0.10.0 before copying it.');
}
mkdirSync(output, { recursive: true });
copyFileSync(join(wiki, 'public/rendered/bearing-housing.svg'), join(output, 'bearing-housing.svg'));
for (const ext of ['musa', 'pdf']) {
  copyFileSync(join(wiki, `public/examples/bearing-housing.${ext}`), join(output, `bearing-housing.${ext}`));
}
console.log('Copied the bearing housing drawing, PDF and preview from the wiki.');
