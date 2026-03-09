import { NextRequest, NextResponse } from 'next/server';
import { fetchEncounters } from '@/lib/api';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  const encounters = await fetchEncounters(parseInt(id));
  return NextResponse.json(encounters, {
    headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate' },
  });
}
