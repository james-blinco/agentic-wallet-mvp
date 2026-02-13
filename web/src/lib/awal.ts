import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';

const ARTIFACT_DIR = process.env.VERCEL === '1' ? '/tmp' : path.join(process.cwd(), 'artifacts');

async function logArtifact(line: string) {
  try {
    await mkdir(ARTIFACT_DIR, { recursive: true });
    const file = path.join(ARTIFACT_DIR, `awal-${new Date().toISOString().slice(0, 10)}.log`);
    await appendFile(file, line + '\n', 'utf8');
  } catch {
    // non-fatal logging path
  }
}

export async function runAwal(args: string[]) {
  const started = Date.now();

  // Vercel serverless functions cannot reliably run local CLI wallet flows.
  if (process.env.VERCEL === '1') {
    const msg = 'AWAL CLI execution is disabled on Vercel runtime. Use local app or self-hosted worker for live wallet actions.';
    await logArtifact(JSON.stringify({ ts: new Date().toISOString(), ok: false, args, ms: Date.now() - started, message: msg }));
    return { ok: false, error: msg };
  }

  try {
    const { execFile } = await import('node:child_process');
    const { promisify } = await import('node:util');
    const execFileAsync = promisify(execFile);

    const { stdout, stderr } = await execFileAsync('npx', ['-y', 'awal', ...args, '--json'], {
      timeout: 60_000,
      maxBuffer: 2 * 1024 * 1024,
      env: process.env,
    });

    const out = stdout?.trim() || '{}';
    const json = JSON.parse(out);
    await logArtifact(JSON.stringify({ ts: new Date().toISOString(), ok: true, args, ms: Date.now() - started }));
    return { ok: true, data: json, stderr };
  } catch (error: any) {
    const message = error?.stderr || error?.message || 'Unknown awal error';
    await logArtifact(JSON.stringify({ ts: new Date().toISOString(), ok: false, args, ms: Date.now() - started, message }));
    return { ok: false, error: message };
  }
}

export function clampUsdAmount(n: number) {
  const max = Number(process.env.MAX_TX_USDC || 5);
  if (!Number.isFinite(n) || n <= 0) throw new Error('Invalid amount');
  if (n > max) throw new Error(`Amount exceeds MAX_TX_USDC (${max})`);
  return n;
}
