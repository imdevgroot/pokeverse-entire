import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pokeapi.co/api/v2';

// Item category to display name mapping
const CATEGORY_MAP: Record<string, string> = {
  'held-items': 'Held Items',
  'berries': 'Berries',
  'medicine': 'Medicine',
  'pokeballs': 'Poké Balls',
  'machines': 'TMs / HMs / TRs',
  'evolution': 'Evolution Items',
  'key-items': 'Key Items',
  'battle-items': 'Battle Items',
  'collectibles': 'Collectibles',
  'all-mail': 'Mail',
  'loot': 'Loot',
  'stat-boosts': 'Stat Boosts',
  'effort-drop': 'Effort Drop',
  'other': 'Other',
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get('limit') ?? '40');
  const offset = parseInt(searchParams.get('offset') ?? '0');
  const search = searchParams.get('search') ?? '';
  const category = searchParams.get('category') ?? '';

  try {
    const listRes = await fetch(`${BASE}/item?limit=10000&offset=0`, { next: { revalidate: 86400 } });
    const listData = await listRes.json();
    let allItems: { name: string; url: string }[] = listData.results;
    const totalAll = listData.count ?? allItems.length;

    if (search) {
      allItems = allItems.filter((i) => i.name.includes(search.toLowerCase()));
    }

    const page = allItems.slice(offset, offset + limit);

    const details = await Promise.allSettled(
      page.map((i) => fetch(i.url, { next: { revalidate: 86400 } }).then((r) => r.json()))
    );

    let items = details
      .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled')
      .map((d) => {
        const item = d.value;
        return {
          id: item.id,
          name: item.name,
          category: item.category?.name ?? 'other',
          categoryLabel: CATEGORY_MAP[item.category?.name] ?? item.category?.name ?? 'Other',
          sprite: item.sprites?.default ?? '',
          effect: item.effect_entries?.find((e: any) => e.language.name === 'en')?.short_effect ?? '',
          flingPower: item.fling_power ?? null,
        };
      });

    if (category) items = items.filter((i) => i.category === category);

    return NextResponse.json({ items, total: totalAll }, {
      headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
