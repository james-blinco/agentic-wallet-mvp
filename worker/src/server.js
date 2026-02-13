import express from 'express';
import cors from 'cors';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const app = express();

const PORT = Number(process.env.PORT || 8080);
const API_KEY = String(process.env.WORKER_API_KEY || '');
const ALLOWED_ORIGIN = String(process.env.ALLOWED_ORIGIN || '');
const MAX_TX_USDC = Number(process.env.MAX_TX_USDC || 5);
const ALLOWED_X402_HOSTS = String(process.env.ALLOWED_X402_HOSTS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

if (!API_KEY) {
  console.error('Missing WORKER_API_KEY');
  process.exit(1);
}

app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: ALLOWED_ORIGIN || true }));

app.use((req, res, next) => {
  const key = req.header('x-worker-key');
  if (key !== API_KEY) return res.status(401).json({ ok: false, error: 'unauthorized' });
  next();
});

function safeAmount(n) {
  if (!Number.isFinite(n) || n <= 0) throw new Error('Invalid amount');
  if (n > MAX_TX_USDC) throw new Error(`Amount exceeds MAX_TX_USDC (${MAX_TX_USDC})`);
  return n;
}

async function runAwal(args) {
  try {
    const { stdout, stderr } = await execFileAsync('npx', ['-y', 'awal', ...args, '--json'], {
      timeout: 60_000,
      maxBuffer: 2 * 1024 * 1024,
      env: process.env,
    });
    const out = (stdout || '').trim() || '{}';
    return { ok: true, data: JSON.parse(out), stderr };
  } catch (error) {
    return { ok: false, error: error?.stderr || error?.message || 'Unknown awal error' };
  }
}

app.get('/health', (_req, res) => res.json({ ok: true }));
app.get('/wallet/status', async (_req, res) => {
  const r = await runAwal(['status']);
  res.status(r.ok ? 200 : 500).json(r);
});
app.get('/wallet/address', async (_req, res) => {
  const r = await runAwal(['address']);
  res.status(r.ok ? 200 : 500).json(r);
});
app.get('/wallet/balance', async (_req, res) => {
  const r = await runAwal(['balance']);
  res.status(r.ok ? 200 : 500).json(r);
});

app.post('/wallet/login-init', async (req, res) => {
  const email = String(req.body?.email || process.env.WALLET_AUTH_EMAIL || '').trim();
  if (!email) return res.status(400).json({ ok: false, error: 'email required' });
  const r = await runAwal(['auth', 'login', email]);
  res.status(r.ok ? 200 : 500).json(r);
});

app.post('/wallet/login-verify', async (req, res) => {
  const flowId = String(req.body?.flowId || '').trim();
  const otp = String(req.body?.otp || '').trim();
  if (!flowId || !otp) return res.status(400).json({ ok: false, error: 'flowId and otp required' });
  const r = await runAwal(['auth', 'verify', flowId, otp]);
  res.status(r.ok ? 200 : 500).json(r);
});

app.post('/x402/search', async (req, res) => {
  const query = String(req.body?.query || '').trim();
  if (!query) return res.status(400).json({ ok: false, error: 'query required' });
  const r = await runAwal(['x402', 'bazaar', 'search', query]);
  res.status(r.ok ? 200 : 500).json(r);
});

app.post('/x402/pay', async (req, res) => {
  const url = String(req.body?.url || '').trim();
  const amount = req.body?.amount;
  if (!url) return res.status(400).json({ ok: false, error: 'url required' });
  if (ALLOWED_X402_HOSTS.length && !ALLOWED_X402_HOSTS.some((h) => url.includes(h))) {
    return res.status(400).json({ ok: false, error: 'url not in ALLOWED_X402_HOSTS' });
  }
  if (amount != null) {
    try { safeAmount(Number(amount)); } catch (e) { return res.status(400).json({ ok: false, error: e.message }); }
  }
  const r = await runAwal(['x402', 'pay', url]);
  res.status(r.ok ? 200 : 500).json(r);
});

app.listen(PORT, () => {
  console.log(`agentic-wallet-worker listening on :${PORT}`);
});
