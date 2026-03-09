import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'All Dragon Type Pokémon — PokéDex v2',
  description: 'Complete list of all Dragon type Pokémon. Browse every Dragon-type from Gen 1 to Gen 9 with stats and sprites.',
  keywords: 'dragon type pokemon, dragon pokemon list, all dragon pokemon',
};

export default function DragonTypesPage() {
  return (
    <SEOPokemonPage
      title="All Dragon Type Pokémon"
      description="Every Dragon-type Pokémon from Generation I to IX — browse them all."
      breadcrumb="Dragon Types"
      fetchType="dragon"
      seeAlso={[
        { label: 'Fire Types', href: '/pokemon/fire-types' },
        { label: 'Water Types', href: '/pokemon/water-types' },
        { label: 'All Pokémon', href: '/pokedex' },
      ]}
    />
  );
}
