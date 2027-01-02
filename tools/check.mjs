import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const origin = 'https://reactnative.by/';
const read = (file) => readFileSync(join(root, file), 'utf8');
const errors = [];
const all = (html, regex) => [...html.matchAll(regex)].map((match) => match[1]);

const sitemap = read('sitemap.xml');
const addresses = all(sitemap, /<loc>([^<]+)<\/loc>/g);
const fileOf = (address) => `${address.slice(origin.length)}index.html`;
const files = addresses.map(fileOf);
const pages = Object.fromEntries([...files, '404.html'].map((file) => [file, read(file)]));
const ids = (html) => all(html, /\sid="([^"]+)"/g);
const external = (html) => all(html, /<a [^>]*href="(https?:[^"]+)"/g);

for (const file of readdirSync(root, { recursive: true }).filter((name) => name.endsWith('index.html'))) {
  if (!files.includes(file)) errors.push(`sitemap.xml: no entry for ${file}`);
}

for (const [file, html] of Object.entries(pages)) {
  const links = [
    ...all(html, /\s(?:href|src)="([^"]+)"/g),
    ...all(html, /\ssrcset="([^"]+)"/gi).flatMap((set) => set.split(',').map((item) => item.trim().split(' ')[0])),
  ];
  for (const link of new Set(links)) {
    if (/^(https?|mailto):/.test(link)) continue;
    const [path, anchor] = link.split('#');
    let target = path ? join(root, path.startsWith('/') ? path : join(dirname(file), path)) : join(root, file);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${file}: missing file ${link}`);
    else if (anchor && !ids(readFileSync(target, 'utf8')).includes(anchor)) errors.push(`${file}: no element with id for ${link}`);
  }
  for (const [img] of html.matchAll(/<img [^>]*>/g)) {
    for (const attribute of ['alt', 'width', 'height']) {
      if (!new RegExp(`\\s${attribute}="[^"]+"`).test(img)) errors.push(`${file}: <img> without ${attribute}: ${img.slice(0, 90)}`);
    }
  }
  const repeated = ids(html).filter((id, index, list) => list.indexOf(id) !== index);
  if (repeated.length) errors.push(`${file}: repeated ids ${repeated.join(', ')}`);
  const headings = html.match(/<h1[ >]/g)?.length ?? 0;
  if (headings !== 1) errors.push(`${file}: ${headings} <h1> instead of 1`);
}

const contactLink = /<a [^>]*href="(?:mailto:|https:\/\/t\.me\/|https:\/\/www\.linkedin\.com\/)[^]*?<\/a>/g;
const outline = (page) => {
  const html = page.replace(contactLink, '').replace(/<script type="application\/ld\+json">[^]*?<\/script>/g, '');
  return {
    ids: ids(html).join(' '),
    'external links': external(html).join(' ').replaceAll('yandex.com/', 'yandex.ru/').replaceAll('/en/', '/ru/'),
    images: all(html, /<img src="([^"]+)"/g).join(' '),
    tags: all(html, /<([a-z][a-z0-9]*)/g).join(' '),
  };
};
const languages = (html) => all(html, /<link rel="alternate" (hreflang="[^"]+" href="[^"]+")/g).join(' ');

for (const address of addresses) {
  const file = fileOf(address);
  const html = pages[file];
  if (!file.startsWith('en/')) {
    const twin = pages[`en/${file}`];
    if (!twin) errors.push(`${file}: no English page`);
    else {
      const [ru, en] = [outline(html), outline(twin)];
      for (const key of Object.keys(ru)) if (ru[key] !== en[key]) errors.push(`${file} and en/${file} differ in: ${key}`);
      if (!languages(html) || languages(html) !== languages(twin)) errors.push(`${file} and en/${file} differ in: hreflang`);
    }
  }
  const canonical = all(html, /<link rel="canonical" href="([^"]+)"/g);
  if (canonical.join() !== address) errors.push(`${file}: canonical is ${canonical}`);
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
  const shareImage = all(html, /<meta property="og:image" content="https:\/\/reactnative\.by\/([^"]+)"/g)[0] ?? '';
  if (!existsSync(join(root, shareImage))) errors.push(`${file}: missing share image ${shareImage}`);
  const style = all(html, /<style>([^]*?)<\/style>/g)[0] ?? '';
  if (!html.includes(`style-src 'sha256-${createHash('sha256').update(style).digest('base64')}'`)) {
    errors.push(`${file}: the security policy blocks the styles`);
  }
}

for (const [name, tag] of [
  ['title', /<title>([^<]+)<\/title>/g],
  ['description', /<meta name="description" content="([^"]+)"/g],
]) {
  const texts = files.map((file) => all(pages[file], tag)[0]);
  if (new Set(texts).size !== texts.length) errors.push(`two pages have the same ${name}`);
}

const size = (list) => list.reduce((sum, file) => sum + gzipSync(readFileSync(join(root, file))).length / 1024, 0);
const heaviest = (list) => [list.sort((a, b) => size([b]) - size([a]))[0]];
const inFolder = (folder, end) => readdirSync(join(root, folder)).filter((file) => file.endsWith(end)).map((file) => `${folder}/${file}`);
const scripts = inFolder('assets', '.js');
const textScripts = scripts.filter((file) => /\.(ru|en)-/.test(file));
for (const [name, list, limit] of [
  ['heaviest page with styles', heaviest([...files]), 14],
  ['scripts before the page has loaded', scripts.filter((file) => pages['index.html'].includes(file)), 3],
  ['scripts of a first visit', scripts.filter((file) => !textScripts.includes(file)), 102],
  ['heaviest text', heaviest([...textScripts]), 5],
  ['font', ['fonts/onest.woff2'], 30],
  ['heaviest project screen', heaviest(inFolder('images/work', '.avif')), 50],
  ['heaviest CV', heaviest(inFolder('.', '.pdf')), 200],
]) {
  console.log(`${size(list).toFixed(1).padStart(6)} KB of ${limit} KB  ${name}`);
  if (size(list) > limit) errors.push(`${name}: ${list}, ${size(list).toFixed(1)} KB, the limit is ${limit} KB`);
}

if (read('CNAME').trim() !== 'reactnative.by') errors.push('CNAME: wrong domain');
for (const file of ['robots.txt', 'google8553cad7d496743b.html', 'yandex_3800e1f486f4b704.html', 'yandex_6ced71a66df86b47.html', 'indexnow.txt', 'Evgen_Prushak_Fullstack.pdf']) {
  if (!existsSync(join(root, file))) errors.push(`missing file ${file}`);
}

if (process.argv.includes('--links')) {
  const headers = { 'user-agent': 'Mozilla/5.0' };
  await Promise.all([...new Set(files.flatMap((file) => external(pages[file])))].map(async (url) => {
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
