export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { runAwal } from '@/lib/awal';

export async function GET() {
  const r = await runAwal(['balance']);
  return NextResponse.json(r, { status: r.ok ? 200 : 500 });
}
