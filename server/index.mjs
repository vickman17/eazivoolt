/* ============================================================
   Eazivoolt admin/blog backend.

   A dependency-free Node HTTP server that:
     1. serves the built static site from dist/ (with SPA fallback),
     2. exposes a small JSON API that manages blog posts stored in
        data/insights.json — create, read, update, delete,
     3. gates all writes behind a simple password (ADMIN_PASSWORD).

   Run:   node server/index.mjs
   Env:   ADMIN_PASSWORD  (default: eazivoolt-admin)
          PORT            (default: 4000)
   ============================================================ */

import { createServer } from 'node:http';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { readFile, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve, join, normalize, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST_DIR = resolve(ROOT, 'dist');
const DATA_FILE = resolve(ROOT, 'data', 'insights.json');

const PORT = Number(process.env.PORT) || 4000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'eazivoolt-admin';

/* Session token is derived from the password, so changing the password
   invalidates every previously issued token (no server-side session store). */
const SESSION_TOKEN = createHmac('sha256', ADMIN_PASSWORD)
  .update('eazivoolt-admin-session')
  .digest('hex');

/* ---------- helpers ---------- */

const safeEqual = (a, b) => {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
};

const slugify = (value = '') =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

async function readStore() {
  try {
    const raw = await readFile(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeStore(posts) {
  await writeFile(DATA_FILE, `${JSON.stringify(posts, null, 2)}\n`, 'utf8');
}

/** Keep only the fields a post is allowed to have, normalised. */
function cleanPost(input = {}) {
  const body = Array.isArray(input.body)
    ? input.body
        .filter((b) => b && typeof b === 'object' && b.type)
        .map((b) =>
          b.type === 'ul'
            ? { type: 'ul', items: (b.items || []).map((i) => String(i)).filter(Boolean) }
            : { type: b.type, text: String(b.text || '') }
        )
    : [];

  return {
    slug: slugify(input.slug || input.title || ''),
    title: String(input.title || '').trim(),
    category: String(input.category || '').trim(),
    readTime: String(input.readTime || '').trim(),
    excerpt: String(input.excerpt || '').trim(),
    image: String(input.image || '').trim(),
    body,
  };
}

function validatePost(post) {
  const errors = [];
  if (!post.title) errors.push('Title is required.');
  if (!post.slug) errors.push('Slug is required (or add a title to generate one).');
  if (!post.body.length) errors.push('Add at least one content block.');
  return errors;
}

/* ---------- HTTP plumbing ---------- */

function send(res, status, data, headers = {}) {
  const payload = data === undefined ? '' : JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolvePromise, reject) => {
    let raw = '';
    let tooBig = false;
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        tooBig = true;
        req.destroy();
      }
    });
    req.on('end', () => {
      if (tooBig) return reject(Object.assign(new Error('Payload too large'), { status: 413 }));
      if (!raw) return resolvePromise({});
      try {
        resolvePromise(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON body'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

const isAuthed = (req) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  return Boolean(token) && safeEqual(token, SESSION_TOKEN);
};

/* ---------- API ---------- */

async function handleApi(req, res, url) {
  const { pathname } = url;
  const method = req.method || 'GET';

  // POST /api/login
  if (pathname === '/api/login' && method === 'POST') {
    const body = await readJsonBody(req);
    if (safeEqual(body.password || '', ADMIN_PASSWORD)) {
      return send(res, 200, { token: SESSION_TOKEN });
    }
    return send(res, 401, { error: 'Incorrect password.' });
  }

  // Everything below /api/insights requires auth for writes.
  const listMatch = pathname === '/api/insights';
  const itemMatch = pathname.match(/^\/api\/insights\/(.+)$/);
  if (!listMatch && !itemMatch) return send(res, 404, { error: 'Not found' });

  if (method === 'GET') {
    const posts = await readStore();
    if (listMatch) return send(res, 200, posts);
    const slug = decodeURIComponent(itemMatch[1]);
    const post = posts.find((p) => p.slug === slug);
    return post ? send(res, 200, post) : send(res, 404, { error: 'Post not found' });
  }

  if (!isAuthed(req)) return send(res, 401, { error: 'Not authorised. Please sign in again.' });

  if (method === 'POST' && listMatch) {
    const post = cleanPost(await readJsonBody(req));
    const errors = validatePost(post);
    if (errors.length) return send(res, 400, { error: errors.join(' ') });

    const posts = await readStore();
    if (posts.some((p) => p.slug === post.slug)) {
      return send(res, 409, { error: `A post with the slug "${post.slug}" already exists.` });
    }
    posts.unshift(post);
    await writeStore(posts);
    return send(res, 201, post);
  }

  if (method === 'PUT' && itemMatch) {
    const slug = decodeURIComponent(itemMatch[1]);
    const posts = await readStore();
    const index = posts.findIndex((p) => p.slug === slug);
    if (index === -1) return send(res, 404, { error: 'Post not found' });

    const post = cleanPost(await readJsonBody(req));
    const errors = validatePost(post);
    if (errors.length) return send(res, 400, { error: errors.join(' ') });

    if (post.slug !== slug && posts.some((p) => p.slug === post.slug)) {
      return send(res, 409, { error: `A post with the slug "${post.slug}" already exists.` });
    }
    posts[index] = { ...post, slug: post.slug || slug };
    await writeStore(posts);
    return send(res, 200, posts[index]);
  }

  if (method === 'DELETE' && itemMatch) {
    const slug = decodeURIComponent(itemMatch[1]);
    const posts = await readStore();
    const next = posts.filter((p) => p.slug !== slug);
    if (next.length === posts.length) return send(res, 404, { error: 'Post not found' });
    await writeStore(next);
    res.writeHead(204);
    return res.end();
  }

  return send(res, 405, { error: 'Method not allowed' });
}

/* ---------- static file serving ---------- */

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function sendFile(res, filePath, status = 200) {
  const buf = await readFile(filePath);
  res.writeHead(status, {
    'Content-Type': MIME[extname(filePath).toLowerCase()] || 'application/octet-stream',
  });
  res.end(buf);
}

async function serveStatic(req, res, url) {
  if (!existsSync(DIST_DIR)) {
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Build not found. Run "npm run build" first, then start the server.');
  }

  // Resolve the requested path safely inside dist/.
  const decoded = decodeURIComponent(url.pathname);
  const rel = normalize(decoded).replace(/^(\.\.[/\\])+/, '').replace(/^[/\\]+/, '');
  const target = join(DIST_DIR, rel);

  if (target !== DIST_DIR && !target.startsWith(DIST_DIR + sep)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  try {
    const info = await stat(target);
    if (info.isFile()) return await sendFile(res, target);

    // Directory request → try its pre-rendered index.html.
    const dirIndex = join(target, 'index.html');
    if (existsSync(dirIndex)) return await sendFile(res, dirIndex);
  } catch {
    // fall through to SPA fallback
  }

  const shell = join(DIST_DIR, 'app-shell.html');
  const fallback = existsSync(shell) ? shell : join(DIST_DIR, 'index.html');
  if (existsSync(fallback)) return sendFile(res, fallback, 200);

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  return res.end('Not found');
}

/* ---------- server ---------- */

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  try {
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return await handleApi(req, res, url);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return send(res, 405, { error: 'Method not allowed' });
    }
    return await serveStatic(req, res, url);
  } catch (err) {
    const status = err.status || 500;
    if (status >= 500) console.error('[server]', err);
    if (!res.headersSent) send(res, status, { error: err.message || 'Server error' });
  }
});

server.listen(PORT, () => {
  console.log(`\n  Eazivoolt server running`);
  console.log(`  → http://localhost:${PORT}`);
  console.log(`  → Admin: http://localhost:${PORT}/admin`);
  console.log(`  → Data:  ${DATA_FILE}`);
  if (!process.env.ADMIN_PASSWORD) {
    console.log(`  ⚠  Using default password "eazivoolt-admin". Set ADMIN_PASSWORD to change it.`);
  }
  console.log('');
});
