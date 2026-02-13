export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { callWorker } from '@/lib/worker';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const query = String(body.query || '').trim();
  if (!query) return NextResponse.json({ ok: false, error: 'query required' }, { status: 400 });

  const r = await callWorker('/x402/search', {
    method: 'POST',
    body: JSON.stringify({ query }),
  });
  return NextResponse.json(r.body, { status: r.status });
}
