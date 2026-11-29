/**
 * Central HTTP client for the Spring Boot backend. Every request in the app goes through `request()`.
 *
 * - Base URL comes from VITE_API_BASE_URL (see .env). Empty = same origin.
 * - Handles JSON *and* plain-text bodies (register / verify / resend return plain Strings).
 * - Normalises every failure into an ApiError whose `message` is safe to show to a user:
 *   it prefers the backend ErrorResponse.message, and never exposes stack traces / Java internals.
 *
 * JWT later: add the Authorization header in `buildHeaders()` below and (optionally) a 401 handler
 * in `request()`. Nothing else in the app needs to change.
 */
const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '');
const TIMEOUT_MS = 15000;

const FALLBACK = {
  network: "We can't reach the Turfx server right now. Please check your connection and try again.",
  timeout: 'The server is taking too long to respond. Please try again.',
  tooMany: 'Too many attempts. Please wait a moment and try again.',
  client: "We couldn't process your request. Please check your details and try again.",
  server: 'Something went wrong on our side. Please try again in a moment.',
  unexpected: 'We received an unexpected response from the server. Please try again.',
};

export class ApiError extends Error {
  /**
   * @param {string} message  safe, user-facing text
   * @param {{status?: number, kind?: 'http'|'network'|'timeout'|'response', details?: unknown}} [meta]
   */
  constructor(message, { status = 0, kind = 'http', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.kind = kind;
    this.details = details; // raw backend payload, for debugging only: never render it
  }
}

// Anything that looks like a Java/Spring internal rather than a human sentence.
const TECHNICAL =
  /exception|\bat [\w.$]+\(|\bjava\.|\bjavax\.|org\.springframework|org\.hibernate|com\.mysql|stack ?trace|\bnull\b|no message available|<\/?[a-z][^>]*>/i;

/** Returns the text if it is a clean, human-readable message; otherwise null. */
export function sanitizeMessage(text) {
  if (typeof text !== 'string') return null;
  const t = text.trim();
  if (!t || t.length > 250 || TECHNICAL.test(t)) return null;
  return t;
}

function messageFromPayload(data) {
  if (typeof data === 'string') return sanitizeMessage(data);
  if (!data || typeof data !== 'object') return null;

  const direct = sanitizeMessage(data.message);
  if (direct) return direct;

  // Bean-validation style payloads: { errors: [{ defaultMessage }] } or { errors: { field: 'msg' } }
  const { errors } = data;
  if (Array.isArray(errors)) {
    const joined = errors.map((e) => (typeof e === 'string' ? e : e?.defaultMessage || e?.message)).filter(Boolean).join(' ');
    return sanitizeMessage(joined);
  }
  if (errors && typeof errors === 'object') return sanitizeMessage(Object.values(errors).join(' '));
  return null;
}

function fallbackForStatus(status) {
  if (status === 429) return FALLBACK.tooMany;
  if (status >= 500) return FALLBACK.server;
  return FALLBACK.client;
}

/** Read the body as JSON when it looks like JSON, otherwise as plain text. */
async function readBody(res) {
  const text = await res.text();
  const trimmed = text.trim();
  if (!trimmed) return null;
  if (/^[{["]/.test(trimmed)) {
    try {
      return JSON.parse(trimmed);
    } catch {
      /* fall through to plain text */
    }
  }
  return trimmed;
}

function buildHeaders(hasBody) {
  const headers = { Accept: 'application/json, text/plain;q=0.9, */*;q=0.8' };
  if (hasBody) headers['Content-Type'] = 'application/json';
  // JWT integration point: headers.Authorization = `Bearer ${token}`;
  return headers;
}

export async function request(path, { method = 'GET', body } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    let res;
    try {
      res = await fetch(`${BASE_URL}${path}`, {
        method,
        headers: buildHeaders(body !== undefined),
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (err) {
      if (err?.name === 'AbortError') throw new ApiError(FALLBACK.timeout, { kind: 'timeout' });
      // Browsers report "server down", DNS failure and CORS rejection all as the same TypeError.
      if (import.meta.env.DEV) console.warn(`[api] ${method} ${BASE_URL}${path} failed before a response (server down or CORS?)`, err);
      throw new ApiError(FALLBACK.network, { kind: 'network' });
    }

    const data = await readBody(res);

    if (!res.ok) {
      if (import.meta.env.DEV) console.warn(`[api] ${method} ${path} -> ${res.status}`, data);
      throw new ApiError(messageFromPayload(data) ?? fallbackForStatus(res.status), { status: res.status, details: data });
    }
    return data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    // Aborted while reading the body
    if (err?.name === 'AbortError') throw new ApiError(FALLBACK.timeout, { kind: 'timeout' });
    throw new ApiError(FALLBACK.unexpected, { kind: 'response' });
  } finally {
    clearTimeout(timer);
  }
}

export const post = (path, body) => request(path, { method: 'POST', body });
export { FALLBACK as API_FALLBACK_MESSAGES };
