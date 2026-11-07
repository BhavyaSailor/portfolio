// Calls Gemini with automatic fallback between models.
// "High demand" (HTTP 503), rate limits and timeouts on one model are common;
// trying the next model in the chain keeps the chat working.

const DEFAULT_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
const COOLDOWN_MS = 60_000; // skip a model for this long after it fails
const cooldowns = new Map();

export function modelChain(env = process.env) {
  const list = (env.GEMINI_MODELS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (list.length) return [...new Set(list)];
  // Legacy single-model variable: use it first, then the defaults as backups.
  const legacy = (env.GEMINI_MODEL || '').trim();
  return [...new Set([legacy, ...DEFAULT_MODELS].filter(Boolean))];
}

export function resetModelCooldowns() {
  cooldowns.clear();
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error('timeout'), { code: 'TIMEOUT' })), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// Errors where another model cannot help because the key itself is the problem.
function isFatal(err) {
  const status = Number(err?.status ?? err?.code);
  return status === 401 || status === 403 || /API key not valid|API_KEY_INVALID|PERMISSION_DENIED/i.test(String(err?.message));
}

export function describeError(err) {
  const status = Number(err?.status ?? err?.code);
  const msg = String(err?.message ?? '');
  if (err?.code === 'TIMEOUT') return 'timeout';
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) return 'rate_limited';
  if (status === 503 || /UNAVAILABLE|high demand|overloaded/i.test(msg)) return 'busy';
  return 'error';
}

export async function generateAnswer({ client, system, input, models = modelChain(), maxAnswer = 1500 }) {
  const perAttemptMs = Number(process.env.GEMINI_TIMEOUT_MS) || 12_000;
  const budgetMs = 26_000; // stays under the 30s function limit in vercel.json
  const started = Date.now();
  const now = started;

  // Healthy models first; recently failed ones only as a last resort.
  const ready = models.filter((m) => (cooldowns.get(m) ?? 0) <= now);
  const order = [...ready, ...models.filter((m) => !ready.includes(m))];

  let lastErr;
  for (const model of order) {
    const remaining = budgetMs - (Date.now() - started);
    if (remaining < 2500) break;

    try {
      const interaction = await withTimeout(
        client.interactions.create({
          model,
          system_instruction: system,
          input,
          tools: [],
          store: false,
          generation_config: { temperature: 0.2 },
        }),
        Math.min(perAttemptMs, remaining)
      );
      const answer = String(interaction?.output_text ?? '').trim().slice(0, maxAnswer);
      if (!answer) throw Object.assign(new Error('empty answer'), { code: 'EMPTY' });
      cooldowns.delete(model);
      return { answer, model };
    } catch (err) {
      lastErr = err;
      console.error(`[chat] ${model} failed (${describeError(err)}):`, err?.status ?? err?.code ?? '', err?.message);
      if (isFatal(err)) throw err;
      cooldowns.set(model, Date.now() + COOLDOWN_MS);
    }
  }
  throw lastErr ?? new Error('No model available');
}
