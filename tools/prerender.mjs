// Puts the rendered pages into the built HTML, so that search engines and link previews
// get the whole text without running JavaScript.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pages } from '../node_modules/.prerender/render.js';

for (const [file, { title, html }] of Object.entries(pages)) {
  const path = `dist/${file}`;
  let page = readFileSync(path, 'utf8');
  const put = (search, value) => {
    if (page.split(search).length !== 2) throw new Error(`${path}: needs exactly one ${search}`);
    page = page.replace(search, () => value);
  };
  const [link, href] = page.match(/<link rel="stylesheet"[^>]* href="([^"]+)">/);
  const css = readFileSync(`dist${href}`, 'utf8');
  put(link, `<style>${css}</style>`);
  put("style-src 'self'", `style-src 'sha256-${createHash('sha256').update(css).digest('base64')}'`);
  put('<!--title-->', title);
  put('<!--app-->', html);
  writeFileSync(path, page);
}
