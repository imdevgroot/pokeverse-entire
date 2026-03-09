import { NextRequest, NextResponse } from 'next/server';
import { fetchPokemonDetail } from '@/lib/api';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  // Support name or number
  const BASE = 'https://pokeapi.co/api/v2';
  let numId: number;
  if (isNaN(Number(id))) {
    // Resolve name to id
    try {
      const res = await fetch(`${BASE}/pokemon/${id.toLowerCase()}`, { next: { revalidate: 3600 } });
      if (!res.ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      const data = await res.json();
      numId = data.id;
    } catch {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
  } else {
    numId = Number(id);
  }

  const pokemon = await fetchPokemonDetail(numId);
  if (!pokemon) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json(pokemon, {
    headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate' },
  });
}
