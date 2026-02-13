export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { callWorker } from '@/lib/worker';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || process.env.WALLET_AUTH_EMAIL || '').trim();
  if (!email) return NextResponse.json({ ok: false, error: 'email required' }, { status: 400 });

  const r = await callWorker('/wallet/login-init', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
  return NextResponse.json(r.body, { status: r.status });
}
