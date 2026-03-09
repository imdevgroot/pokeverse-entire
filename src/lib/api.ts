import { PokemonDetail, EvolutionNode, LocationEncounter } from './types';

const BASE = 'https://pokeapi.co/api/v2';

export async function fetchPokemonList(limit: number, offset: number) {
  const res = await fetch(`${BASE}/pokemon?limit=${limit}&offset=${offset}`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  return data.results as { name: string; url: string }[];
}

export async function fetchPokemonBasic(nameOrId: string | number) {
  const res = await fetch(`${BASE}/pokemon/${nameOrId}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchPokemonDetail(id: number): Promise<PokemonDetail | null> {
  try {
    const [pokemonRes, speciesRes] = await Promise.all([
      fetch(`${BASE}/pokemon/${id}`, { next: { revalidate: 3600 } }),
      fetch(`${BASE}/pokemon-species/${id}`, { next: { revalidate: 3600 } }),
    ]);

    if (!pokemonRes.ok) return null;
    const pokemon = await pokemonRes.json();
    const species = speciesRes.ok ? await speciesRes.json() : null;

    // Flavor text
    const flavorEntry = species?.flavor_text_entries?.find(
      (e: any) => e.language.name === 'en'
    );
    const flavorText = flavorEntry?.flavor_text?.replace(/\f|\n/g, ' ') ?? '';

    // Genus
    const genusEntry = species?.genera?.find((g: any) => g.language.name === 'en');
    const genus = genusEntry?.genus ?? '';

    // Generation
    const generation = species?.generation?.name?.replace('generation-', 'Gen ').toUpperCase() ?? '';

    // Evolution chain
    let evolutionChain: EvolutionNode[] = [];
    let evolutionChainId = 0;
    if (species?.evolution_chain?.url) {
      const chainIdMatch = species.evolution_chain.url.match(/\/(\d+)\/?$/);
      if (chainIdMatch) {
        evolutionChainId = parseInt(chainIdMatch[1]);
        const chainRes = await fetch(species.evolution_chain.url, { next: { revalidate: 3600 } });
        if (chainRes.ok) {
          const chainData = await chainRes.json();
          evolutionChain = flattenChain(chainData.chain);
        }
      }
    }

    // Moves - include all version group details for the latest games
    const moves = pokemon.moves?.map((m: any) => {
      // Find the most recent version group that has data
      const vgd = m.version_group_details[m.version_group_details.length - 1];
      return {
        name: m.move.name,
        learnMethod: vgd?.move_learn_method?.name ?? 'unknown',
        level: vgd?.level_learned_at ?? 0,
      };
    }) ?? [];

    // Egg groups
    const eggGroups: string[] = species?.egg_groups?.map((eg: any) => eg.name) ?? [];

    return {
      id: pokemon.id,
      name: pokemon.name,
      types: pokemon.types.map((t: any) => t.type.name),
      sprites: {
        front_default: pokemon.sprites?.front_default ?? '',
        front_shiny: pokemon.sprites?.front_shiny ?? '',
        front_female: pokemon.sprites?.front_female ?? null,
        official_artwork: pokemon.sprites?.other?.['official-artwork']?.front_default ?? pokemon.sprites?.front_default ?? '',
        official_artwork_shiny: pokemon.sprites?.other?.['official-artwork']?.front_shiny ?? pokemon.sprites?.front_shiny ?? '',
      },
      stats: pokemon.stats.map((s: any) => ({
        name: s.stat.name,
        value: s.base_stat,
      })),
      abilities: pokemon.abilities.map((a: any) => ({
        name: a.ability.name,
        isHidden: a.is_hidden,
      })),
      height: pokemon.height,
      weight: pokemon.weight,
      base_experience: pokemon.base_experience,
      moves,
      species: {
        flavorText,
        genus,
        generation,
        genderRate: species?.gender_rate ?? -1,
        isLegendary: species?.is_legendary ?? false,
        isMythical: species?.is_mythical ?? false,
        evolutionChainId,
        catchRate: species?.capture_rate ?? 0,
        baseHappiness: species?.base_happiness ?? 0,
        eggGroups,
        eggCycles: species?.hatch_counter ?? 0,
      },
      evolutionChain,
    };
  } catch {
    return null;
  }
}

export async function fetchEncounters(id: number): Promise<LocationEncounter[]> {
  try {
    const res = await fetch(`${BASE}/pokemon/${id}/encounters`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data: any[] = await res.json();

    const map: Record<string, Set<string>> = {};
    for (const enc of data) {
      const locationName = enc.location_area?.name?.replace(/-/g, ' ') ?? '';
      for (const vd of enc.version_details ?? []) {
        const game = vd.version?.name ?? '';
        if (!map[locationName]) map[locationName] = new Set();
        map[locationName].add(game);
      }
    }

    return Object.entries(map).map(([locationArea, games]) => ({
      locationArea,
      games: [...games],
    }));
  } catch {
    return [];
  }
}

function flattenChain(chain: any): EvolutionNode[] {
  const nodes: EvolutionNode[] = [];
  const idMatch = chain.species?.url?.match(/\/(\d+)\/?$/);
  const id = idMatch ? parseInt(idMatch[1]) : 0;
  nodes.push({
    id,
    name: chain.species?.name ?? '',
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
  });
  for (const next of chain.evolves_to ?? []) {
    nodes.push(...flattenChain(next));
  }
  return nodes;
}

export async function fetchAllPokemonForGen(start: number, end: number) {
  const limit = end - start + 1;
  const offset = start - 1;
  const list = await fetchPokemonList(limit, offset);
  const details = await Promise.allSettled(
    list.map((p) => fetchPokemonBasic(p.name))
  );
  return details
    .filter((d): d is PromiseFulfilledResult<any> => d.status === 'fulfilled' && d.value !== null)
    .map((d) => {
      const p = d.value;
      return {
        id: p.id,
        name: p.name,
        types: p.types?.map((t: any) => t.type.name) ?? [],
        sprite: p.sprites?.front_default ?? '',
        shinySprite: p.sprites?.front_shiny ?? '',
        baseStatTotal: p.stats?.reduce((acc: number, s: any) => acc + s.base_stat, 0) ?? 0,
      };
    });
}
