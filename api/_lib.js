// Latihan TWK — backend library (Vercel serverless functions).
// Storage: Vercel Blob (private). Auth: email + password (scrypt), session JWT cookie.
// Single-user personal app: signup locks after the first account exists,
// except the email in env ALLOWED_EMAIL (password-reset path, set temporarily by admin).
import crypto from 'node:crypto';
import { put, get, del } from '@vercel/blob';

/* ---------------- storage adapters ---------------- */

export const blobStore = {
  async read(path) {
    try {
      const result = await get(path, { access: 'private' });
      if (!result || !result.stream) return null;
      return await new Response(result.stream).text();
    } catch (e) {
      return null;
    }
  },
  async write(path, text) {
    await put(path, text, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 0,
      contentType: 'application/json',
    });
  },
  async remove(path) {
    try {
      const result = await get(path, { access: 'private' });
      if (result && result.blob && result.blob.url) await del(result.blob.url);
    } catch (e) { /* probe cleanup is best-effort */ }
  },
};

export function memoryStore() {
  const map = new Map();
  return {
    async read(path) { return map.has(path) ? map.get(path) : null; },
    async write(path, text) { map.set(path, text); },
    async remove(path) { map.delete(path); },
    _map: map,
  };
}

async function readJson(store, path, fallback) {
  const text = await store.read(path);
  if (text === null || text === undefined) return fallback;
  try {
    const parsed = JSON.parse(text);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (e) {
    return fallback;
  }
}

async function writeJson(store, path, obj) {
  await store.write(path, JSON.stringify(obj));
}

/* ---------------- session secret + JWT ---------------- */

let cachedSecret = null;

async function getSecret(store) {
  if (cachedSecret) return cachedSecret;
  const existing = await readJson(store, 'config/session-secret.json', null);
  if (existing && typeof existing.secret === 'string' && existing.secret.length >= 32) {
    cachedSecret = existing.secret;
    return cachedSecret;
  }
  const secret = crypto.randomBytes(32).toString('hex');
  await writeJson(store, 'config/session-secret.json', { secret });
  cachedSecret = secret;
  return secret;
}

function b64url(buf) {
  return Buffer.from(buf).toString('base64url');
}

function signJwt(payload, secret) {
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64url(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret).update(header + '.' + body).digest('base64url');
  return header + '.' + body + '.' + sig;
}

function verifyJwt(token, secret) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const expected = crypto.createHmac('sha256', secret).update(parts[0] + '.' + parts[1]).digest();
  let given;
  try { given = Buffer.from(parts[2], 'base64url'); } catch (e) { return null; }
  if (given.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(given, expected)) return null;
  let payload;
  try { payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')); } catch (e) { return null; }
  if (!payload || typeof payload.exp !== 'number' || payload.exp < Math.floor(Date.now() / 1000)) return null;
  return payload;
}

/* ---------------- passwords ---------------- */

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPassword(password, salt, hash) {
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

/* ---------------- http helpers ---------------- */

function parseCookies(req) {
  const header = (req.headers && (req.headers.cookie || req.headers.Cookie)) || '';
  const out = {};
  for (const part of String(header).split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.length > 0) {
    try { return JSON.parse(req.body); } catch (e) { return null; }
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (chunks.length === 0) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return null; }
}

function sendJson(res, status, obj) {
  res.status(status).json(obj);
}

function setSessionCookie(res, token) {
  const maxAge = 30 * 24 * 3600;
  res.setHeader('Set-Cookie', `twk_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`);
}

function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', 'twk_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0');
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SESSION_DAYS = 30;

/* ---------------- handlers ---------------- */

export function createHandlers(store) {
  async function loadUsers() {
    const users = await readJson(store, 'auth/users.json', []);
    return Array.isArray(users) ? users : [];
  }

  async function saveUsers(users) {
    await writeJson(store, 'auth/users.json', users);
  }

  async function currentUser(req) {
    const token = parseCookies(req).twk_session;
    if (!token) return null;
    const secret = await getSecret(store);
    const payload = verifyJwt(token, secret);
    if (!payload || !payload.sub) return null;
    const users = await loadUsers();
    return users.find((u) => u.id === payload.sub) || null;
  }

  async function issueSession(res, user) {
    const secret = await getSecret(store);
    const now = Math.floor(Date.now() / 1000);
    const token = signJwt({ sub: user.id, email: user.email, iat: now, exp: now + SESSION_DAYS * 24 * 3600 }, secret);
    setSessionCookie(res, token);
  }

  async function signup(req, res) {
    try {
      const body = await readBody(req);
      if (!body) return sendJson(res, 400, { error: 'Data tidak valid.' });
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!EMAIL_RE.test(email)) return sendJson(res, 400, { error: 'Format email tidak valid.' });
      if (password.length < 8) return sendJson(res, 400, { error: 'Kata sandi minimal 8 karakter.' });
      const users = await loadUsers();
      const allowedEmail = String(process.env.ALLOWED_EMAIL || '').trim().toLowerCase();
      const existing = users.find((u) => u.email === email);
      if (existing) {
        if (allowedEmail && email === allowedEmail) {
          const { salt, hash } = hashPassword(password);
          existing.salt = salt;
          existing.hash = hash;
          await saveUsers(users);
          await issueSession(res, existing);
          return sendJson(res, 200, { email: existing.email, reset: true });
        }
        return sendJson(res, 409, { error: 'Email sudah terdaftar. Silakan masuk.' });
      }
      if (users.length > 0 && email !== allowedEmail) {
        return sendJson(res, 403, { error: 'Pendaftaran ditutup. Aplikasi ini untuk satu pengguna.' });
      }
      const { salt, hash } = hashPassword(password);
      const user = { id: crypto.randomUUID(), email, salt, hash, createdAt: new Date().toISOString() };
      users.push(user);
      await saveUsers(users);
      await issueSession(res, user);
      return sendJson(res, 201, { email: user.email });
    } catch (e) {
      console.error('signup error', e);
      return sendJson(res, 500, { error: 'Terjadi kesalahan di server.' });
    }
  }

  async function login(req, res) {
    try {
      const body = await readBody(req);
      if (!body) return sendJson(res, 400, { error: 'Data tidak valid.' });
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const users = await loadUsers();
      const user = users.find((u) => u.email === email);
      if (!user || !verifyPassword(password, user.salt, user.hash)) {
        return sendJson(res, 401, { error: 'Email atau kata sandi salah.' });
      }
      await issueSession(res, user);
      return sendJson(res, 200, { email: user.email });
    } catch (e) {
      console.error('login error', e);
      return sendJson(res, 500, { error: 'Terjadi kesalahan di server.' });
    }
  }

  async function logout(req, res) {
    clearSessionCookie(res);
    return sendJson(res, 200, { ok: true });
  }

  async function me(req, res) {
    try {
      const user = await currentUser(req);
      if (!user) return sendJson(res, 401, { error: 'Belum masuk.' });
      return sendJson(res, 200, { email: user.email });
    } catch (e) {
      console.error('me error', e);
      return sendJson(res, 500, { error: 'Terjadi kesalahan di server.' });
    }
  }

  async function getProgress(req, res) {
    try {
      const user = await currentUser(req);
      if (!user) return sendJson(res, 401, { error: 'Belum masuk.' });
      const data = await readJson(store, `progress/${user.id}.json`, null);
      if (!data) return sendJson(res, 200, { simpan: {}, riwayat: {}, updatedAt: null, updated_at: null });
      return sendJson(res, 200, {
        simpan: isPlainObject(data.simpan) ? data.simpan : {},
        riwayat: isPlainObject(data.riwayat) ? data.riwayat : {},
        updatedAt: data.updatedAt || null,
        updated_at: data.updatedAt || null,
      });
    } catch (e) {
      console.error('getProgress error', e);
      return sendJson(res, 500, { error: 'Terjadi kesalahan di server.' });
    }
  }

  async function putProgress(req, res) {
    try {
      const user = await currentUser(req);
      if (!user) return sendJson(res, 401, { error: 'Belum masuk.' });
      const body = await readBody(req);
      if (!body || !isPlainObject(body.simpan) || !isPlainObject(body.riwayat)) {
        return sendJson(res, 400, { error: 'Format progres tidak valid.' });
      }
      const serialized = JSON.stringify(body);
      if (serialized.length > 500000) return sendJson(res, 413, { error: 'Progres terlalu besar.' });
      const updatedAt = new Date().toISOString();
      await writeJson(store, `progress/${user.id}.json`, { simpan: body.simpan, riwayat: body.riwayat, updatedAt });
      return sendJson(res, 200, { updatedAt, updated_at: updatedAt });
    } catch (e) {
      console.error('putProgress error', e);
      return sendJson(res, 500, { error: 'Terjadi kesalahan di server.' });
    }
  }

  async function setup(req, res) {
    try {
      await getSecret(store);
      const probe = { t: Date.now() };
      await writeJson(store, 'config/probe.json', probe);
      const back = await readJson(store, 'config/probe.json', null);
      const probeOk = back && back.t === probe.t;
      await store.remove('config/probe.json');
      const users = await loadUsers();
      return sendJson(res, 200, { ok: true, probe: probeOk ? 'ok' : 'gagal', users: users.length });
    } catch (e) {
      console.error('setup error', e);
      return sendJson(res, 500, { error: 'Terjadi kesalahan di server.' });
    }
  }

  return { signup, login, logout, me, getProgress, putProgress, setup };
}
