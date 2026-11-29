// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (C) 2026 Pranay Kiran
// Run npm run render in the wiki first. Copy its engine-plotted example to this site.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

const wiki = resolve(process.argv[2] ?? '../musacad_wiki');
const output = resolve('public/examples');
const manifest = JSON.parse(readFileSync(join(wiki, 'src/data/rendered.json'), 'utf8'));
const example = manifest['shf08_shaft_holder'];
if (example?.engine !== '0.10.0') {
  throw new Error('Render the SHF08 shaft holder with Musa CAD 0.10.0 before copying it.');
}
mkdirSync(output, { recursive: true });
copyFileSync(join(wiki, 'public/rendered/shf08_shaft_holder.svg'), join(output, 'shf08_shaft_holder.svg'));
for (const ext of ['musa', 'pdf']) {
  copyFileSync(join(wiki, `public/examples/shf08_shaft_holder.${ext}`), join(output, `shf08_shaft_holder.${ext}`));
}
console.log('Copied the SHF08 shaft holder drawing, PDF and preview from the wiki.');
