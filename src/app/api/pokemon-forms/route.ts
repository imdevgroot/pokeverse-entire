import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pokeapi.co/api/v2';

export interface PokemonFormData {
  id: number;
  name: string;
  isDefault: boolean;
  types: string[];
  sprite: string;
  artwork: string;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get('name');
  if (!name) return NextResponse.json([], { status: 400 });

  try {
    const speciesRes = await fetch(`${BASE}/pokemon-species/${name.toLowerCase()}`, {
      next: { revalidate: 86400 },
    });
    if (!speciesRes.ok) return NextResponse.json([]);
    const species = await speciesRes.json();

    const varieties: { is_default: boolean; pokemon: { name: string; url: string } }[] = species.varieties ?? [];

    // Fetch basic data for each variety
    const results = await Promise.allSettled(
      varieties.map(async (v) => {
        const res = await fetch(`${BASE}/pokemon/${v.pokemon.name}`, {
          next: { revalidate: 86400 },
        });
        if (!res.ok) return null;
        const p = await res.json();
        return {
          id: p.id as number,
          name: p.name as string,
          isDefault: v.is_default,
          types: (p.types as any[]).map((t) => t.type.name) as string[],
          sprite: (p.sprites?.front_default ?? '') as string,
          artwork: (p.sprites?.other?.['official-artwork']?.front_default ?? p.sprites?.front_default ?? '') as string,
        } satisfies PokemonFormData;
      })
    );

    const forms = results
      .filter((r): r is PromiseFulfilledResult<PokemonFormData> => r.status === 'fulfilled' && r.value !== null)
      .map((r) => r.value)
      .sort((a, b) => (a.isDefault ? -1 : 1) - (b.isDefault ? -1 : 1));

    return NextResponse.json(forms, {
      headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' },
    });
  } catch {
    return NextResponse.json([]);
  }
}
