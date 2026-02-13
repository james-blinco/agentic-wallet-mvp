export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { runAwal } from '@/lib/awal';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const flowId = String(body.flowId || '').trim();
  const otp = String(body.otp || '').trim();
  if (!flowId || !otp) return NextResponse.json({ ok: false, error: 'flowId and otp required' }, { status: 400 });
  const r = await runAwal(['auth', 'verify', flowId, otp]);
  return NextResponse.json(r, { status: r.ok ? 200 : 500 });
}
