export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { callWorker } from '@/lib/worker';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const flowId = String(body.flowId || '').trim();
  const otp = String(body.otp || '').trim();
  if (!flowId || !otp) return NextResponse.json({ ok: false, error: 'flowId and otp required' }, { status: 400 });

  const r = await callWorker('/wallet/login-verify', {
    method: 'POST',
    body: JSON.stringify({ flowId, otp }),
  });
  return NextResponse.json(r.body, { status: r.status });
}
