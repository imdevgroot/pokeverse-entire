import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'Legendary Pokémon — All Legendaries — PokéDex v2',
  description: 'Complete list of all Legendary and Mythical Pokémon across all generations. Find every legendary from Articuno to Iron Leaves.',
  keywords: 'legendary pokemon, all legendaries, mythical pokemon, legendary list',
};

const LEGENDARY_IDS = [
  144,145,146,150,151,243,244,245,249,250,251,377,378,379,380,381,382,383,384,385,386,
  480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,638,639,640,641,642,643,
  644,645,646,647,648,649,716,717,718,719,720,721,772,773,785,786,787,788,789,790,791,
  792,800,801,802,807,808,809,888,889,890,891,892,893,894,895,896,897,898,905,1001,1002,
  1003,1004,1007,1008,1009,1010,1020,1021,1022,1023,1024,1025
];

export default function LegendaryPage() {
  return (
    <SEOPokemonPage
      title="Legendary Pokémon"
      description={`All ${LEGENDARY_IDS.length} Legendary and Mythical Pokémon from Generation I through IX.`}
      breadcrumb="Legendary"
      ids={LEGENDARY_IDS}
      seeAlso={[
        { label: 'Pseudo-Legendaries', href: '/pokemon/pseudo-legendary' },
        { label: 'Starter Pokémon', href: '/pokemon/starter-pokemon' },
        { label: 'All Pokémon', href: '/pokedex' },
      ]}
    />
  );
}
