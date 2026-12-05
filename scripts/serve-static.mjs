// Dedicated static server for the Storybook build. Resolves the directory from the repository root (not the Vite
// root, apps/showcase), verifies the resources the story accessibility tests need, and logs every request failure.
import { createServer } from 'node:http';
import { existsSync, readdirSync, statSync, createReadStream } from 'node:fs';
import path from 'node:path';

const [dirArg = 'storybook-static', portArg = '6007'] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, '..', dirArg);
const port = Number(portArg);

const required = ['index.html', 'iframe.html'];
const missing = required.filter((f) => !existsSync(path.join(root, f)));
if (missing.length) {
  console.error(`[serve-static] ${root} is missing ${missing.join(', ')}. Run "npm run build-storybook" first.`);
  process.exit(1);
}
const storyIndex = ['index.json', 'stories.json'].find((f) => existsSync(path.join(root, f)));
const assets = path.join(root, 'assets');
const ext = (e) => (existsSync(assets) ? readdirSync(assets).filter((f) => f.endsWith(e)).length : 0);
if (!storyIndex || !ext('.js') || !ext('.css')) {
  console.error(`[serve-static] incomplete build in ${root}: story index=${storyIndex ?? 'none'}, js=${ext('.js')}, css=${ext('.css')}`);
  process.exit(1);
}
console.log(`[serve-static] serving ${root} on http://127.0.0.1:${port} (story index: ${storyIndex}, js: ${ext('.js')}, css: ${ext('.css')})`);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.map': 'application/json',
};

createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = path.join(root, urlPath);
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!existsSync(file)) {
    console.warn(`[serve-static] 404 ${urlPath}`);
    res.writeHead(404).end('Not found');
    return;
  }
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1');
