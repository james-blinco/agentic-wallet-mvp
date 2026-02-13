export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { runAwal } from '@/lib/awal';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const query = String(body.query || '').trim();
  if (!query) return NextResponse.json({ ok: false, error: 'query required' }, { status: 400 });
  const r = await runAwal(['x402', 'bazaar', 'search', query]);
  return NextResponse.json(r, { status: r.ok ? 200 : 500 });
}
