import { Suspense } from 'react';
import AbilitiesClient from './AbilitiesClient';

export const metadata = {
  title: 'Abilities Database — PokéDex v2',
  description: 'Browse all Pokémon abilities with detailed descriptions, effects, and lists of Pokémon that have each ability.',
};

export default function AbilitiesPage() {
  return (
    <Suspense fallback={null}>
      <AbilitiesClient />
    </Suspense>
  );
}
