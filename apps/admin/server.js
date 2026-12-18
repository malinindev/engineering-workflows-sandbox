import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';

// The page title comes from the gitignored .env.local (TITLE=...), like a real app's local config.
const env = existsSync(new URL('.env.local', import.meta.url)) ? readFileSync(new URL('.env.local', import.meta.url), 'utf8') : '';
const title = /^TITLE=(.*)$/m.exec(env)?.[1] ?? 'Admin';
const page = readFileSync(new URL('public/index.html', import.meta.url), 'utf8').replaceAll('{{title}}', title);

createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(page);
}).listen(Number(process.env.PORT ?? 3001));
