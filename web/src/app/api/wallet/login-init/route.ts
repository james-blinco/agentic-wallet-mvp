export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { runAwal } from '@/lib/awal';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || process.env.WALLET_AUTH_EMAIL || '').trim();
  if (!email) return NextResponse.json({ ok: false, error: 'email required' }, { status: 400 });
  const r = await runAwal(['auth', 'login', email]);
  return NextResponse.json(r, { status: r.ok ? 200 : 500 });
}
