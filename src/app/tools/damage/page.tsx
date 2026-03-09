import { Suspense } from 'react';
import DamageClient from './DamageClient';

export const metadata = {
  title: 'Damage Calculator — PokéDex v2',
  description: 'Calculate Pokémon damage ranges using the Gen 8/9 damage formula. Shows min/max rolls, OHKO/2HKO indicators.',
};

export default function DamagePage() {
  return <Suspense fallback={null}><DamageClient /></Suspense>;
}
