import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pokeapi.co/api/v2';

// Maps our category value to PokéAPI fetch strategy
type CategoryConfig =
  | { type: 'category'; slugs: string[] }
  | { type: 'attribute'; slug: string }
  | { type: 'berry' };

const CATEGORY_CONFIG: Record<string, CategoryConfig> = {
  'held-items': { type: 'attribute', slug: 'holdable' },
  'berries': { type: 'berry' },
  'medicine': { type: 'category', slugs: ['medicine'] },
  'pokeballs': { type: 'category', slugs: ['pokeballs'] },
  'machines': { type: 'category', slugs: ['all-machines'] },
  'evolution': { type: 'category', slugs: ['evolution'] },
  'battle-items': { type: 'category', slugs: ['stat-boosts'] },
  'key-items': { type: 'category', slugs: ['key-items'] },
};

const CATEGORY_LABELS: Record<string, string> = {
  'held-items': 'Held Items',
  'berries': 'Berries',
  'medicine': 'Medicine',
  'pokeballs': 'Poké Balls',
  'machines': 'TMs & HMs',
  'evolution': 'Evolution Items',
  'battle-items': 'Battle Items',
  'key-items': 'Key Items',
};

async function fetchItemNames(config: CategoryConfig): Promise<string[]> {
  if (config.type === 'berry') {
    const res = await fetch(`${BASE}/berry?limit=100`, { next: { revalidate: 86400 } });
    const data = await res.json();
    // Berry names need to be mapped to item names (e.g. "cheri" -> "cheri-berry")
    return (data.results as { name: string }[]).map((b) => `${b.name}-berry`);
  }

  if (config.type === 'attribute') {
    const res = await fetch(`${BASE}/item-attribute/${config.slug}`, { next: { revalidate: 86400 } });
    const data = await res.json();
    return (data.items as { name: string }[]).map((i) => i.name);
  }

  // category type
  const names: string[] = [];
  for (const slug of config.slugs) {
    try {
      const res = await fetch(`${BASE}/item-category/${slug}`, { next: { revalidate: 86400 } });
      if (!res.ok) continue;
      const data = await res.json();
      names.push(...(data.items as { name: string }[]).map((i) => i.name));
    } catch {
      // skip bad slugs
    }
  }
  return names;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') ?? '';
  const offset = parseInt(searchParams.get('offset') ?? '0');
  const limit = parseInt(searchParams.get('limit') ?? '40');

  if (!category || !CATEGORY_CONFIG[category]) {
    return NextResponse.json({ error: 'Invalid category' }, { status: 400 });
  }

  try {
    const config = CATEGORY_CONFIG[category];
    const allNames = await fetchItemNames(config);

    const total = allNames.length;
    const page = allNames.slice(offset, offset + limit);

    const details = await Promise.allSettled(
      page.map((name) =>
        fetch(`${BASE}/item/${name}`, { next: { revalidate: 86400 } }).then((r) => r.json())
      )
    );

    const items = details
      .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled')
      .map((d) => {
        const item = d.value;
        return {
          id: item.id,
          name: item.name,
          category,
          categoryLabel: CATEGORY_LABELS[category] ?? category,
          sprite: item.sprites?.default ?? '',
          effect: item.effect_entries?.find((e: any) => e.language.name === 'en')?.short_effect ?? '',
          flingPower: item.fling_power ?? null,
        };
      });

    return NextResponse.json({ items, total }, {
      headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
