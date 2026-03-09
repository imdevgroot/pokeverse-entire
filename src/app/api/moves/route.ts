import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pokeapi.co/api/v2';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get('limit') ?? '40');
  const offset = parseInt(searchParams.get('offset') ?? '0');
  const search = searchParams.get('search') ?? '';
  const type = searchParams.get('type') ?? '';
  const category = searchParams.get('category') ?? '';
  const gen = searchParams.get('gen') ?? '';

  try {
    // Fetch full move list
    const listRes = await fetch(`${BASE}/move?limit=10000&offset=0`, { next: { revalidate: 86400 } });
    const listData = await listRes.json();
    let allMoves: { name: string; url: string }[] = listData.results;

    // Apply search filter on names
    if (search) {
      allMoves = allMoves.filter((m) => m.name.includes(search.toLowerCase()));
    }

    // FIX: when type filter is active, use the type endpoint to get ALL moves of that type
    if (type) {
      const typeRes = await fetch(`${BASE}/type/${type}`, { next: { revalidate: 86400 } });
      const typeData = await typeRes.json();
      const typeMoveNames = new Set<string>((typeData.moves ?? []).map((m: { name: string }) => m.name));
      allMoves = allMoves.filter((m) => typeMoveNames.has(m.name));
    }

    const totalFiltered = allMoves.length;

    // Paginate AFTER type/search filtering
    const page = allMoves.slice(offset, offset + limit);

    // Fetch move details
    const details = await Promise.allSettled(
      page.map((m) => fetch(m.url, { next: { revalidate: 86400 } }).then((r) => r.json()))
    );

    let moves = details
      .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled')
      .map((d) => {
        const m = d.value;
        return {
          id: m.id,
          name: m.name,
          type: m.type?.name ?? '',
          category: m.damage_class?.name ?? '',
          power: m.power ?? null,
          accuracy: m.accuracy ?? null,
          pp: m.pp ?? null,
          effect: m.effect_entries?.find((e: any) => e.language.name === 'en')?.short_effect ?? '',
          generation: m.generation?.name?.replace('generation-', 'gen-') ?? '',
        };
      });

    // Filter by category and gen after fetching details
    if (category) moves = moves.filter((m) => m.category === category);
    if (gen) moves = moves.filter((m) => m.generation === gen);

    return NextResponse.json(
      { moves, total: type ? totalFiltered : (listData.count ?? allMoves.length) },
      { headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' } }
    );
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
