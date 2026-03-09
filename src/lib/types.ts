export const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
  stellar: '#4FC3F7',
  unknown: '#9E9E9E',
};

// Type effectiveness chart [attacker][defender] = multiplier
export const TYPE_CHART: Record<string, Record<string, number>> = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice:      { water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

export function getTypeEffectiveness(attackerTypes: string[], defenderTypes: string[]): number {
  let multiplier = 1;
  for (const attType of attackerTypes) {
    for (const defType of defenderTypes) {
      multiplier *= TYPE_CHART[attType]?.[defType] ?? 1;
    }
  }
  return multiplier;
}

export const GENERATIONS = [
  { label: 'Gen I', start: 1, end: 151 },
  { label: 'Gen II', start: 152, end: 251 },
  { label: 'Gen III', start: 252, end: 386 },
  { label: 'Gen IV', start: 387, end: 493 },
  { label: 'Gen V', start: 494, end: 649 },
  { label: 'Gen VI', start: 650, end: 721 },
  { label: 'Gen VII', start: 722, end: 809 },
  { label: 'Gen VIII', start: 810, end: 905 },
  { label: 'Gen IX', start: 906, end: 1025 },
];

export const ALL_TYPES = [
  'normal','fire','water','electric','grass','ice',
  'fighting','poison','ground','flying','psychic','bug',
  'rock','ghost','dragon','dark','steel','fairy'
];

export interface PokemonListItem {
  id: number;
  name: string;
  types: string[];
  sprite: string;
  shinySprite: string;
  baseStatTotal: number;
}

export interface LocationEncounter {
  locationArea: string;
  games: string[];
}

export interface PokemonDetail {
  id: number;
  name: string;
  types: string[];
  sprites: {
    front_default: string;
    front_shiny: string;
    front_female: string | null;
    official_artwork: string;
    official_artwork_shiny: string;
  };
  stats: { name: string; value: number }[];
  abilities: { name: string; isHidden: boolean }[];
  height: number;
  weight: number;
  base_experience: number;
  moves: { name: string; learnMethod: string; level: number }[];
  species: {
    flavorText: string;
    genus: string;
    generation: string;
    genderRate: number;
    isLegendary: boolean;
    isMythical: boolean;
    evolutionChainId: number;
    catchRate: number;
    baseHappiness: number;
    eggGroups: string[];
    eggCycles: number;
  };
  evolutionChain: EvolutionNode[];
}

export interface EvolutionNode {
  id: number;
  name: string;
  sprite: string;
}
