// Checks the built site in dist/ as search engines receive it: plain HTML, no JavaScript. No dependencies.
//   node tools/check.mjs            files, anchors, images, texts and tags for search engines, both languages in step
//   node tools/check.mjs --links    the same, plus every external link
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const read = (file) => readFileSync(join(root, file), 'utf8');
const errors = [];
const all = (html, regex) => [...html.matchAll(regex)].map((match) => match[1]);

const pages = Object.fromEntries(['index.html', 'en/index.html', '404.html'].map((file) => [file, read(file)]));
const ids = (html) => all(html, /\sid="([^"]+)"/g);
const external = (html) => all(html, /<a [^>]*href="(https?:[^"]+)"/g);

for (const [file, html] of Object.entries(pages)) {
  const links = [
    ...all(html, /\s(?:href|src)="([^"]+)"/g),
    ...all(html, /\ssrcset="([^"]+)"/gi).flatMap((set) => set.split(',').map((item) => item.trim().split(' ')[0])),
  ];
  for (const link of new Set(links)) {
    if (/^(https?|mailto):/.test(link)) continue;
    if (link.startsWith('#')) {
      if (!ids(html).includes(link.slice(1))) errors.push(`${file}: no element with id for ${link}`);
      continue;
    }
    let target = link.startsWith('/') ? join(root, link) : join(root, dirname(file), link);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${file}: missing file ${link}`);
  }
  for (const [img] of html.matchAll(/<img [^>]*>/g)) {
    for (const attribute of ['alt', 'width', 'height']) {
      if (!new RegExp(`\\s${attribute}="[^"]+"`).test(img)) errors.push(`${file}: <img> without ${attribute}: ${img.slice(0, 90)}`);
    }
  }
  const repeated = ids(html).filter((id, index, list) => list.indexOf(id) !== index);
  if (repeated.length) errors.push(`${file}: repeated ids ${repeated.join(', ')}`);
  // Zero means that the page was not pre-rendered and search engines would get an empty root.
  const headings = html.match(/<h1[ >]/g)?.length ?? 0;
  if (headings !== 1) errors.push(`${file}: ${headings} <h1> instead of 1`);
}

// The two languages must have the same sections, links, images and numbers of elements.
const [ru, en] = [pages['index.html'], pages['en/index.html']];
const outline = (html) => ({
  ids: ids(html).join(' '),
  'external links': external(html).join(' '),
  images: all(html, /<img src="([^"]+)"/g).join(' '),
  tags: all(html.replace(/<script type="application\/ld\+json">[^]*?<\/script>/g, ''), /<([a-z][a-z0-9]*)/g).join(' '),
});
const [ruOutline, enOutline] = [outline(ru), outline(en)];
for (const key of Object.keys(ruOutline)) {
  if (ruOutline[key] !== enOutline[key]) errors.push(`index.html and en/index.html differ in: ${key}`);
}

const sitemap = read('sitemap.xml');
const languages = (html) => all(html, /<link rel="alternate" (hreflang="[^"]+" href="[^"]+")/g).join(' ');
if (!languages(ru) || languages(ru) !== languages(en)) errors.push('index.html and en/index.html differ in: hreflang');
for (const [file, html, address] of [['index.html', ru, 'https://reactnative.by/'], ['en/index.html', en, 'https://reactnative.by/en/']]) {
  const canonical = all(html, /<link rel="canonical" href="([^"]+)"/g)[0];
  if (canonical !== address) errors.push(`${file}: canonical is ${canonical}`);
  if (!sitemap.includes(`<loc>${address}</loc>`)) errors.push(`sitemap.xml: no entry for ${file} (${address})`);
  for (const [name, tag] of [
    ['title', /<title>([^<]+)<\/title>/g],
    ['description', /<meta name="description" content="([^"]+)"/g],
    ['og:title', /<meta property="og:title" content="([^"]+)"/g],
    ['og:description', /<meta property="og:description" content="([^"]+)"/g],
    ['og:image', /<meta property="og:image" content="([^"]+)"/g],
  ]) {
    if (all(html, tag).length !== 1) errors.push(`${file}: needs exactly one ${name}`);
  }
  if (/<meta name="robots"[^>]*noindex/.test(html)) errors.push(`${file}: closed from search engines`);
  all(html, /<script type="application\/ld\+json">([^]*?)<\/script>/g).forEach((json) => JSON.parse(json));
  const style = all(html, /<style>([^]*?)<\/style>/g)[0] ?? '';
  if (!html.includes(`style-src 'sha256-${createHash('sha256').update(style).digest('base64')}'`)) {
    errors.push(`${file}: the security policy blocks the styles`);
  }
}

const size = (files) => files.reduce((sum, file) => sum + gzipSync(readFileSync(join(root, file))).length / 1024, 0);
const scripts = readdirSync(join(root, 'assets')).filter((file) => file.endsWith('.js')).map((file) => `assets/${file}`);
const screens = readdirSync(join(root, 'images/work')).filter((file) => file.endsWith('.avif')).map((file) => `images/work/${file}`);
for (const [name, files, limit] of [
  ['Russian page with styles', ['index.html'], 14],
  ['English page with styles', ['en/index.html'], 14],
  ['scripts before the page has loaded', scripts.filter((file) => ru.includes(file)), 3],
  ['all scripts', scripts, 100],
  ['font', ['fonts/onest.woff2'], 30],
  ['heaviest project screen', [screens.sort((a, b) => size([b]) - size([a]))[0]], 50],
]) {
  console.log(`${size(files).toFixed(1).padStart(6)} KB of ${limit} KB  ${name}`);
  if (size(files) > limit) errors.push(`${name}: ${size(files).toFixed(1)} KB, the limit is ${limit} KB`);
}

// Without these files the domain, or the access to Search Console and Yandex Webmaster, is lost.
if (read('CNAME').trim() !== 'reactnative.by') errors.push('CNAME: wrong domain');
for (const file of ['robots.txt', 'google8553cad7d496743b.html', 'yandex_3800e1f486f4b704.html']) {
  if (!existsSync(join(root, file))) errors.push(`missing file ${file}`);
}

if (process.argv.includes('--links')) {
  // Some sites answer 403 or 999 to scripts but open normally in a browser, so those are shown, not failed.
  const headers = { 'user-agent': 'Mozilla/5.0' };
  await Promise.all([...new Set(external(ru))].map(async (url) => {
    try {
      const { status } = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
      console.log(status, url);
      if (status === 404 || status === 410) errors.push(`dead link ${url}`);
    } catch (error) {
      errors.push(`unreachable ${url} (${error.cause?.code ?? error.name})`);
    }
  }));
}

console.log(errors.length ? errors.join('\n') : 'OK');
process.exitCode = errors.length ? 1 : 0;
