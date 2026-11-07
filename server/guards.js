export const MAX_MESSAGE = 500;
export const MAX_HISTORY = 6;
export const MAX_HISTORY_TEXT = 1200;
const MAX_BODY_BYTES = 20000;

// Origin check: filters casual abuse from other websites. It is not real
// authentication (non-browser clients can send any Origin header), so keep
// quota limits on the Gemini key as the true cost control.
export function allowedOrigin(origin) {
  if (!origin) return false;
  let url;
  try {
    url = new URL(origin);
  } catch {
    return false;
  }
  const list = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean);
  if (list.includes(url.origin)) return true;

  const hosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ].filter(Boolean);
  if (hosts.includes(url.host)) return true;

  const isDev = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'development';
  return isDev && (url.hostname === 'localhost' || url.hostname === '127.0.0.1');
}

// Best-effort per-IP limit. Serverless instances do not share memory, so this
// only slows a burst hitting one warm instance.
const hits = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = Number(process.env.RATE_LIMIT_PER_MIN) || 12;

export function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd) return fwd.split(',')[0].trim();
  return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

export function rateLimited(ip, now = Date.now()) {
  if (hits.size > 500) {
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (req.body.length > MAX_BODY_BYTES) throw new Error('too large');
      return JSON.parse(req.body);
    }
    if (JSON.stringify(req.body).length > MAX_BODY_BYTES) throw new Error('too large');
    return req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error('too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// Strip angle brackets so user text cannot close or fake our prompt tags.
export function cleanText(value, max) {
  return String(value ?? '')
    .replace(/[<>\u0000]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);
}

export function validateBody(body) {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' };
  if (typeof body.message !== 'string') return { ok: false, error: 'Please type a question.' };

  const message = cleanText(body.message, MAX_MESSAGE);
  if (!message) return { ok: false, error: 'Please type a question.' };
  if (body.message.trim().length > MAX_MESSAGE) {
    return { ok: false, error: `Please keep questions under ${MAX_MESSAGE} characters.` };
  }

  let history = [];
  if (body.history !== undefined) {
    if (!Array.isArray(body.history)) return { ok: false, error: 'Invalid request.' };
    history = body.history
      .filter((h) => h && (h.role === 'user' || h.role === 'assistant') && typeof h.text === 'string')
      .slice(-MAX_HISTORY)
      .map((h) => ({ role: h.role, text: cleanText(h.text, MAX_HISTORY_TEXT) }))
      .filter((h) => h.text);
  }
  return { ok: true, message, history };
}
