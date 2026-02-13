export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { callWorker } from '@/lib/worker';

export async function GET() {
  const r = await callWorker('/wallet/address', { method: 'GET' });
  return NextResponse.json(r.body, { status: r.status });
}
