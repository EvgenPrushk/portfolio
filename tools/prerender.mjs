// Puts the rendered pages into the built HTML, so that search engines and link previews
// get the whole text without running JavaScript.
import { readFileSync, writeFileSync } from 'node:fs';
import { pages } from '../node_modules/.prerender/render.js';

for (const [file, html] of Object.entries(pages)) {
  const path = `dist/${file}`;
  const page = readFileSync(path, 'utf8');
  if (!page.includes('<!--app-->')) throw new Error(`${path}: no <!--app--> placeholder`);
  writeFileSync(path, page.replace('<!--app-->', () => html));
}
