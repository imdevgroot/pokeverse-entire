import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'Pseudo-Legendary Pokémon — PokéDex v2',
  description: 'All pseudo-legendary Pokémon with a base stat total of 600. Dragonite, Tyranitar, Metagross, Salamence, Garchomp and more.',
  keywords: 'pseudo legendary pokemon, 600 bst pokemon, dragonite, tyranitar, metagross, garchomp',
};

// All pseudo-legendaries: 3-stage evolutionary lines with exactly 600 BST
const PSEUDO_LEGENDARY_IDS = [
  149,  // Dragonite
  248,  // Tyranitar
  373,  // Salamence
  376,  // Metagross
  445,  // Garchomp
  635,  // Hydreigon
  706,  // Goodra
  784,  // Kommo-o
  887,  // Dragapult
  998,  // Baxcalibur
];

export default function PseudoLegendaryPage() {
  return (
    <SEOPokemonPage
      title="Pseudo-Legendary Pokémon"
      description="The elite 12 pseudo-legendary Pokémon — 3-stage evolutionary lines with a base stat total of 600."
      breadcrumb="Pseudo-Legendaries"
      ids={PSEUDO_LEGENDARY_IDS}
      seeAlso={[
        { label: 'Legendary Pokémon', href: '/pokemon/legendary' },
        { label: 'All Pokémon', href: '/pokedex' },
        { label: 'Speed Tiers', href: '/speed-tiers' },
      ]}
    />
  );
}
