import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pokeapi.co/api/v2';

function mapPokemon(p: any) {
  const stats = p.stats ?? [];
  const speedStat = stats.find((s: any) => s.stat.name === 'speed');
  return {
    id: p.id,
    name: p.name,
    types: p.types?.map((t: any) => t.type.name) ?? [],
    sprite: p.sprites?.front_default ?? '',
    shinySprite: p.sprites?.front_shiny ?? '',
    baseStatTotal: stats.reduce((acc: number, s: any) => acc + s.base_stat, 0) ?? 0,
    baseSpeed: speedStat?.base_stat ?? 0,
  };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const idsParam = searchParams.get('ids');

  // Mode: fetch specific IDs (for type filter)
  if (idsParam) {
    const ids = idsParam.split(',').map((id) => parseInt(id.trim(), 10)).filter(Boolean);
    try {
      const details = await Promise.allSettled(
        ids.map((id) =>
          fetch(`${BASE}/pokemon/${id}`, { next: { revalidate: 3600 } }).then((r) => r.json())
        )
      );
      const pokemon = details
        .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled')
        .map((d) => mapPokemon(d.value))
        .sort((a, b) => a.id - b.id);
      return NextResponse.json({ pokemon }, {
        headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate' },
      });
    } catch {
      return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
    }
  }

  // Mode: paginated list
  const limit = parseInt(searchParams.get('limit') ?? '40');
  const offset = parseInt(searchParams.get('offset') ?? '0');

  try {
    const listRes = await fetch(`${BASE}/pokemon?limit=${limit}&offset=${offset}`, {
      next: { revalidate: 3600 },
    });
    const listData = await listRes.json();
    const names = listData.results as { name: string; url: string }[];
    const total: number = listData.count ?? 1025;

    // Batch fetch details in parallel (capped to requested limit)
    const details = await Promise.allSettled(
      names.map((p) =>
        fetch(`${BASE}/pokemon/${p.name}`, { next: { revalidate: 3600 } }).then((r) => r.json())
      )
    );

    const pokemon = details
      .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled')
      .map((d) => mapPokemon(d.value))
      .sort((a, b) => a.id - b.id);

    return NextResponse.json({ pokemon, total }, {
      headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate' },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
