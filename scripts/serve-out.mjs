#!/usr/bin/env node
// Serves the static export in out/ the way Netlify does: extensionless URLs
// resolve to .html files, unknown paths get 404.html, and out/_headers rules
// are applied. Used by `npm run start` and the Playwright web server.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const outDir = join(import.meta.dirname, '..', 'out');
const portFlag = process.argv.indexOf('--port');
const port = Number(portFlag > -1 ? process.argv[portFlag + 1] : 3000);
const hostFlag = process.argv.indexOf('--hostname');
const hostname = hostFlag > -1 ? process.argv[hostFlag + 1] : '127.0.0.1';

if (!existsSync(join(outDir, 'index.html'))) {
  console.error('No static export found: run `npm run build` first.');
  process.exit(1);
}

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// Netlify _headers: a path line followed by indented "Name: value" lines.
function readHeaderRules() {
  const file = join(outDir, '_headers');
  if (!existsSync(file)) return [];
  const rules = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      rules.push({ path: line.trim(), headers: {} });
      continue;
    }
    const separator = line.indexOf(':');
    rules.at(-1).headers[line.slice(0, separator).trim()] = line
      .slice(separator + 1)
      .trim();
  }
  return rules;
}

const headerRules = readHeaderRules();

function matches(pattern, path) {
  return pattern.endsWith('*')
    ? path.startsWith(pattern.slice(0, -1))
    : pattern === path;
}

function resolveFile(path) {
  const candidates = path.endsWith('/')
    ? [`${path}index.html`]
    : [path, `${path}.html`, `${path}/index.html`];
  for (const candidate of candidates) {
    const file = normalize(join(outDir, candidate));
    if (!file.startsWith(outDir)) return null;
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  const file = resolveFile(path);
  const status = file ? 200 : 404;
  const served = file ?? join(outDir, '404.html');

  const headers = {
    'Content-Type': contentTypes[extname(served)] ?? 'application/octet-stream',
  };
  for (const rule of headerRules) {
    if (matches(rule.path, path)) Object.assign(headers, rule.headers);
  }

  response.writeHead(status, headers);
  response.end(request.method === 'HEAD' ? undefined : readFileSync(served));
}).listen(port, hostname, () => {
  console.log(`Serving out/ at http://${hostname}:${port}`);
});
