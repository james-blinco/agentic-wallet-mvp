const WORKER_URL = (process.env.WALLET_WORKER_URL || '').replace(/\/$/, '');
const WORKER_KEY = process.env.WALLET_WORKER_KEY || '';

export function workerConfigured() {
  return Boolean(WORKER_URL && WORKER_KEY);
}

export async function callWorker(path: string, init?: RequestInit) {
  if (!workerConfigured()) {
    return {
      ok: false,
      status: 500,
      body: {
        ok: false,
        error: 'Worker not configured. Set WALLET_WORKER_URL and WALLET_WORKER_KEY in Vercel.',
      },
    };
  }

  const res = await fetch(`${WORKER_URL}${path}`, {
    ...init,
    headers: {
      'content-type': 'application/json',
      'x-worker-key': WORKER_KEY,
      ...(init?.headers || {}),
    },
    cache: 'no-store',
  });

  const body = await res.json().catch(() => ({ ok: false, error: 'Invalid worker response' }));
  return { ok: res.ok, status: res.status, body };
}
