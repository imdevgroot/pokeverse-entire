import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'All Water Type Pokémon — PokéDex v2',
  description: 'Complete list of all Water type Pokémon. Browse every Water-type from Gen 1 to Gen 9 with stats and sprites.',
  keywords: 'water type pokemon, water pokemon list, all water pokemon',
};

export default function WaterTypesPage() {
  return (
    <SEOPokemonPage
      title="All Water Type Pokémon"
      description="Every Water-type Pokémon from Generation I to IX — browse them all."
      breadcrumb="Water Types"
      fetchType="water"
      seeAlso={[
        { label: 'Fire Types', href: '/pokemon/fire-types' },
        { label: 'Dragon Types', href: '/pokemon/dragon-types' },
        { label: 'All Pokémon', href: '/pokedex' },
      ]}
    />
  );
}
