import { Suspense } from 'react';
import ItemsClient from './ItemsClient';

export const metadata = {
  title: 'Items Database — PokéDex',
  description: 'Complete database of all Pokémon items. Search, filter by category.',
};

export default function ItemsPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <ItemsClient />
      </Suspense>
    </main>
  );
}
