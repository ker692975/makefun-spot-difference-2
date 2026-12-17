import { createServer } from 'http';
import { promises as fs } from 'fs';
import { join, resolve, extname, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const GAME_DIR = resolve(__dirname, 'game');
const DEFAULT_PORT = 8080;

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
};

function parseArgs(): { port: number } {
  const args = process.argv.slice(2);
  let port = DEFAULT_PORT;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && i + 1 < args.length) {
      const p = parseInt(args[i + 1], 10);
      if (!isNaN(p) && p > 0 && p < 65536) port = p;
    }
  }
  return { port };
}

function isPathSafe(requestPath: string): boolean {
  const normalized = resolve(GAME_DIR, requestPath);
  return normalized.startsWith(GAME_DIR);
}

async function serveFile(res: any, filePath: string): Promise<void> {
  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) {
      await serveFile(res, join(filePath, 'index.html'));
      return;
    }
    const ext = extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-cache' });
    const stream = (await import('fs')).createReadStream(filePath);
    stream.pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

const { port } = parseArgs();

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${port}`);
  let pathname = url.pathname;
  if (pathname === '/') pathname = '/index.html';
  pathname = decodeURIComponent(pathname);
  if (pathname.startsWith('/')) pathname = pathname.slice(1);
  if (!isPathSafe(pathname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  const filePath = join(GAME_DIR, pathname);
  await serveFile(res, filePath);
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
  console.log(`Serving ${GAME_DIR}`);
});

process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});