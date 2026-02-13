export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { callWorker } from '@/lib/worker';

const allow = (process.env.ALLOWED_X402_HOSTS || '').split(',').map(s => s.trim()).filter(Boolean);

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const url = String(body.url || '').trim();
  if (!url) return NextResponse.json({ ok: false, error: 'url required' }, { status: 400 });
  if (allow.length && !allow.some(h => url.includes(h))) {
    return NextResponse.json({ ok: false, error: 'url not in ALLOWED_X402_HOSTS' }, { status: 400 });
  }

  const r = await callWorker('/x402/pay', {
    method: 'POST',
    body: JSON.stringify({ url, amount: body.amount }),
  });
  return NextResponse.json(r.body, { status: r.status });
}
