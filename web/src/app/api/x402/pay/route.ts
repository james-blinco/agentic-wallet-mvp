export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { runAwal } from '@/lib/awal';

const allow = (process.env.ALLOWED_X402_HOSTS || '').split(',').map(s => s.trim()).filter(Boolean);

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const url = String(body.url || '').trim();
  if (!url) return NextResponse.json({ ok: false, error: 'url required' }, { status: 400 });
  if (allow.length && !allow.some(h => url.includes(h))) {
    return NextResponse.json({ ok: false, error: 'url not in ALLOWED_X402_HOSTS' }, { status: 400 });
  }
  const r = await runAwal(['x402', 'pay', url]);
  return NextResponse.json(r, { status: r.ok ? 200 : 500 });
}
