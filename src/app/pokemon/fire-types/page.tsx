import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'All Fire Type Pokémon — PokéDex v2',
  description: 'Complete list of all Fire type Pokémon. Browse every Fire-type from Gen 1 to Gen 9 with stats and sprites.',
  keywords: 'fire type pokemon, fire pokemon list, all fire pokemon',
};

export default function FireTypesPage() {
  return (
    <SEOPokemonPage
      title="All Fire Type Pokémon"
      description="Every Fire-type Pokémon from Generation I to IX — browse them all."
      breadcrumb="Fire Types"
      fetchType="fire"
      seeAlso={[
        { label: 'Water Types', href: '/pokemon/water-types' },
        { label: 'Dragon Types', href: '/pokemon/dragon-types' },
        { label: 'All Pokémon', href: '/pokedex' },
      ]}
    />
  );
}
