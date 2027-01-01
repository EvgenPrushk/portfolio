import { execFile } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { promisify } from 'node:util';
import { documents as makeDocuments } from '../node_modules/.print/print.js';

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const types = { '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const run = promisify(execFile);
const documents = makeDocuments(process.env.CV_PHONE);
if (!process.env.CV_PHONE) console.log('CV_PHONE is not set: the CVs have no phone number');
const folder = mkdtempSync(join(tmpdir(), 'print-'));

const server = createServer(({ url }, response) => {
  const document = documents[Number(url.slice(1))];
  if (document) return response.setHeader('content-type', 'text/html').end(document.html);
  try {
    const isTemplate = url.endsWith('.css') || url.startsWith('/print/');
    const file = readFileSync(isTemplate ? join('tools/print', url.replace('/print/', '/')) : `public${url}`);
    response.setHeader('content-type', types[extname(url)] ?? 'application/octet-stream').end(file);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, ready));

for (const [index, { kind, file }] of documents.entries()) {
  const address = `http://localhost:${server.address().port}/${index}`;
  const output = join(folder, `${index}.${kind === 'cv' ? 'pdf' : 'png'}`);
  const options =
    kind === 'cv'
      ? [`--print-to-pdf=${output}`, '--no-pdf-header-footer', '--generate-pdf-document-outline']
      : [`--screenshot=${output}`, '--window-size=1200,630', '--hide-scrollbars'];
  await run(chrome, ['--headless=new', '--disable-gpu', `--user-data-dir=${folder}/chrome`, '--virtual-time-budget=4000', ...options, address]);
  if (kind === 'cv') {
    const sheets = readFileSync(output, 'latin1').match(/\/Type\s*\/Page\b/g).length;
    if (sheets !== 1) throw new Error(`${file}: ${sheets} pages instead of 1`);
    copyFileSync(output, `public/${file}`);
  } else await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', output, '--out', `public/${file}`]);
  console.log(`public/${file}`);
}

server.close();
rmSync(folder, { recursive: true, force: true });
