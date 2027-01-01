import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { cv, pages } from '../node_modules/.prerender/render.js';

const templates = new Map(
  [...new Set(pages.map(({ template }) => template))].map((file) => [file, readFileSync(`dist/${file}`, 'utf8')]),
);

for (const { template, file, head, html } of pages) {
  let page = templates.get(template);
  const put = (search, value) => {
    if (page.split(search).length !== 2) throw new Error(`${file}: needs exactly one ${search}`);
    page = page.replace(search, () => value);
  };
  const [link, href] = page.match(/<link rel="stylesheet"[^>]* href="([^"]+)">/);
  const css = readFileSync(`dist${href}`, 'utf8');
  put(link, `<style>${css}</style>`);
  put("style-src 'self'", `style-src 'sha256-${createHash('sha256').update(css).digest('base64')}'`);
  put('<!--head-->', head);
  put('<!--app-->', html);
  mkdirSync(dirname(`dist/${file}`), { recursive: true });
  writeFileSync(`dist/${file}`, page);
}

const entries = pages.map(({ address, alternates }) => {
  const links = Object.entries({ ...alternates, 'x-default': alternates.en }).map(
    ([language, href]) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}"/>`,
  );
  return ['  <url>', `    <loc>${address}</loc>`, ...links, '  </url>'].join('\n');
});
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
);

copyFileSync(`dist/${cv.address}`, `dist/${cv.oldAddress}`);
