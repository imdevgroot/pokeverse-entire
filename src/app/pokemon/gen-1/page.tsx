import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'Generation 1 Pokémon — Original 151 — PokéDex v2',
  description: 'All 151 original Generation 1 Pokémon from Bulbasaur to Mew. The classic Kanto Pokédex.',
  keywords: 'gen 1 pokemon, original 151 pokemon, kanto pokemon, generation 1',
};

const GEN1_IDS = Array.from({ length: 151 }, (_, i) => i + 1);

export default function Gen1Page() {
  return (
    <SEOPokemonPage
      title="Generation 1 Pokémon (Original 151)"
      description="The classic Kanto Pokédex — all 151 original Pokémon from Bulbasaur (#001) to Mew (#151)."
      breadcrumb="Gen I"
      ids={GEN1_IDS}
      seeAlso={[
        { label: 'Gen 2 Pokémon', href: '/pokedex' },
        { label: 'Legendary Pokémon', href: '/pokemon/legendary' },
        { label: 'Starter Pokémon', href: '/pokemon/starter-pokemon' },
      ]}
    />
  );
}
