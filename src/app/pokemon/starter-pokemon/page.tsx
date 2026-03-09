import SEOPokemonPage from '@/components/SEOPokemonPage';

export const metadata = {
  title: 'All Starter Pokémon — Every Generation — PokéDex v2',
  description: 'Every starter Pokémon from all 9 generations. Grass, Fire, and Water starters plus their evolutions.',
  keywords: 'starter pokemon, all starters, every starter, gen 1 starters, gen 9 starters',
};

// All starter Pokémon (base + evolutions) Gen I-IX
const STARTER_IDS = [
  // Gen 1: Bulbasaur, Charmander, Squirtle lines
  1,2,3, 4,5,6, 7,8,9,
  // Gen 2: Chikorita, Cyndaquil, Totodile lines
  152,153,154, 155,156,157, 158,159,160,
  // Gen 3: Treecko, Torchic, Mudkip lines
  252,253,254, 255,256,257, 258,259,260,
  // Gen 4: Turtwig, Chimchar, Piplup lines
  387,388,389, 390,391,392, 393,394,395,
  // Gen 5: Snivy, Tepig, Oshawott lines
  495,496,497, 498,499,500, 501,502,503,
  // Gen 6: Chespin, Fennekin, Froakie lines
  650,651,652, 653,654,655, 656,657,658,
  // Gen 7: Rowlet, Litten, Popplio lines
  722,723,724, 725,726,727, 728,729,730,
  // Gen 8: Grookey, Scorbunny, Sobble lines
  810,811,812, 813,814,815, 816,817,818,
  // Gen 9: Sprigatito, Fuecoco, Quaxly lines
  906,907,908, 909,910,911, 912,913,914,
];

export default function StarterPokemonPage() {
  return (
    <>
      <SEOPokemonPage
        title="All Starter Pokémon"
        description="Every starter Pokémon from all 9 generations — Grass, Fire, and Water starters plus their full evolutionary lines."
        breadcrumb="Starters"
        ids={STARTER_IDS}
        seeAlso={[
          { label: 'Gen 1 Pokémon', href: '/pokemon/gen-1' },
          { label: 'Legendary Pokémon', href: '/pokemon/legendary' },
          { label: 'All Pokémon', href: '/pokedex' },
        ]}
      />
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 16px 32px', color: '#6a7a8a', fontSize: 13 }}>
        <p>💡 <strong style={{ color: '#9aaabf' }}>Note:</strong> Legends: Arceus starters are Rowlet, Cyndaquil, and Oshawott — the same Pokémon as Gen 7 starters, just set in the Hisui region.</p>
      </div>
    </>
  );
}
