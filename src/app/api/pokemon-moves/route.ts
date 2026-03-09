import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pokeapi.co/api/v2';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const version = searchParams.get('version') ?? 'scarlet-violet';

  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  try {
    const pokemonRes = await fetch(`${BASE}/pokemon/${id}`, { next: { revalidate: 86400 } });
    if (!pokemonRes.ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const pokemon = await pokemonRes.json();

    // Filter moves for this version group
    const versionMoves = pokemon.moves
      .map((m: any) => {
        const vgd = m.version_group_details.find(
          (v: any) => v.version_group.name === version
        );
        if (!vgd) return null;
        return {
          name: m.move.name,
          url: m.move.url,
          learnMethod: vgd.move_learn_method.name,
          level: vgd.level_learned_at,
        };
      })
      .filter(Boolean);

    // Fetch move details in batches of 10 to avoid overwhelming the API
    const movesToFetch = versionMoves.slice(0, 150);
    const batchSize = 10;
    const allMoveDetails: any[] = [];
    for (let i = 0; i < movesToFetch.length; i += batchSize) {
      const batch = movesToFetch.slice(i, i + batchSize);
      const results = await Promise.allSettled(
        batch.map(async (m: any) => {
          const res = await fetch(m.url, { next: { revalidate: 86400 } });
          if (!res.ok) return null;
          const data = await res.json();
          return {
            name: m.name,
            learnMethod: m.learnMethod,
            level: m.level,
            type: data.type?.name ?? '',
            category: data.damage_class?.name ?? '',
            power: data.power ?? null,
            accuracy: data.accuracy ?? null,
            pp: data.pp ?? null,
            effect: data.effect_entries?.find((e: any) => e.language.name === 'en')?.short_effect ?? '',
            description: data.flavor_text_entries?.find((e: any) => e.language.name === 'en')?.flavor_text?.replace(/\f|\n/g, ' ') ?? '',
          };
        })
      );
      allMoveDetails.push(...results);
      if (i + batchSize < movesToFetch.length) await new Promise(r => setTimeout(r, 100));
    }

    const moves = allMoveDetails
      .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled' && d.value !== null)
      .map((d) => d.value);

    return NextResponse.json({ moves, version }, {
      headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
