// Saves briefs from the website's contact form to MongoDB.
// Settings (see .env.example): MONGODB_URI, MONGODB_DB, ALLOWED_ORIGINS, PORT.
// SERVE_DIR is for local previews only: it also serves the built site from this port.
import http from 'node:http';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { MongoClient } from 'mongodb';

const { MONGODB_URI, MONGODB_DB = 'campnai_website', PORT = 4000, SERVE_DIR } = process.env;
if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set');
  process.exit(1);
}
const ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://campnai.com,https://www.campnai.com,https://campnai-website.onrender.com').split(',');
const MAX_BODY = 20_000;
const LIMIT = 10, WINDOW = 10 * 60_000; // briefs per visitor per 10 minutes

const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });
const briefs = client.db(MONGODB_DB).collection('briefs');

// field: [max length, required]
const FIELDS = { name: [120, true], brand: [160, true], email: [200, true], phone: [40, true], need: [60], budget: [60], launch: [3000], day: [40], time: [40] };

function clean(input) {
  const doc = {};
  for (const [key, [max, required]] of Object.entries(FIELDS)) {
    const value = typeof input?.[key] === 'string' ? input[key].trim() : '';
    if ((required && !value) || value.length > max) return { error: `Please check: ${key}` };
    doc[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+$/.test(doc.email)) return { error: 'Please check: email' };
  if (doc.phone.replace(/\D/g, '').length < 10) return { error: 'Please check: phone' };
  if (typeof input.id !== 'string' || !/^[\w-]{16,64}$/.test(input.id)) return { error: 'Please check: id' };
  return { id: input.id, doc };
}

const seen = new Map();
function limited(ip) {
  const now = Date.now();
  if (seen.size > 5000) for (const [k, v] of seen) if (v.at(-1) < now - WINDOW) seen.delete(k);
  const hits = (seen.get(ip) || []).filter(t => t > now - WINDOW);
  if (hits.length >= LIMIT) return true;
  seen.set(ip, [...hits, now]);
  return false;
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) return null;
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString()); } catch { return null; }
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
async function serveSite(url, res) {
  const root = path.resolve(SERVE_DIR);
  const file = path.join(root, url === '/' ? 'index.html' : decodeURIComponent(url));
  if (!file.startsWith(root + path.sep)) return res.writeHead(404).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}

async function handle(req, res) {
  const url = req.url.split('?')[0], origin = req.headers.origin;
  if (ORIGINS.includes(origin)) {
    res.setHeader('access-control-allow-origin', origin);
    res.setHeader('access-control-allow-headers', 'content-type');
    res.setHeader('vary', 'origin');
  }
  const send = (status, body) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));

  if (req.method === 'OPTIONS') return res.writeHead(204).end();
  if (url === '/api/health') return send(200, { ok: true });
  if (url === '/api/briefs') {
    if (req.method !== 'POST') return send(405, { error: 'Use POST' });
    const { error, id, doc } = clean(await readJson(req));
    if (error) return send(400, { error });
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    if (limited(ip)) return send(429, { error: 'Too many requests' });
    // Keyed on the form's id, so a retry updates the same brief instead of adding a second one.
    await briefs.updateOne({ _id: id }, { $set: { ...doc, updatedAt: new Date() }, $setOnInsert: { createdAt: new Date(), status: 'new' } }, { upsert: true });
    return send(201, { ok: true });
  }
  if (SERVE_DIR && req.method === 'GET') return serveSite(url, res);
  send(404, { error: 'Not found' });
}

const server = http.createServer((req, res) => handle(req, res).catch(err => {
  console.error('Request failed:', err.message);
  if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json' });
  res.end('{"error":"Could not save"}');
}));
server.listen(PORT, () => console.log(`CampnAI API on port ${PORT}`));
client.connect().then(() => console.log('MongoDB connected'), err => console.error('MongoDB:', err.message));
process.on('SIGTERM', () => server.close(() => client.close().finally(() => process.exit(0))));
