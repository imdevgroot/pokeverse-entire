import { Suspense } from 'react';
import PokedexDevice from './PokedexDevice';
import styles from './pokedex.module.css';

export const metadata = {
  title: 'PokéDex — Browse All Pokémon',
  description: 'Search, filter, and explore all 1,025 Pokémon with complete stats, moves, and competitive data.',
};

export default function PokedexPage() {
  return (
    <div className={styles.page}>
      <Suspense fallback={null}>
        <PokedexDevice />
      </Suspense>
    </div>
  );
}
