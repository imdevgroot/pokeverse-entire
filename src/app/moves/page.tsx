import { Suspense } from 'react';
import MovesClient from './MovesClient';

export const metadata = {
  title: 'Moves Database — PokéDex',
  description: 'Complete database of all Pokémon moves. Search, filter by type and category.',
};

export default function MovesPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <MovesClient />
      </Suspense>
    </main>
  );
}
