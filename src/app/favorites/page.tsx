import { Suspense } from 'react';
import FavoritesClient from './FavoritesClient';

export const metadata = {
  title: 'My Favorites — PokéDex v2',
  description: 'Your saved favorite Pokémon. Export as Showdown team or open in Team Builder.',
};

export default function FavoritesPage() {
  return <Suspense fallback={null}><FavoritesClient /></Suspense>;
}
