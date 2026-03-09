import { Suspense } from 'react';
import NaturesClient from './NaturesClient';

export const metadata = {
  title: 'Natures Calculator — PokéDex v2',
  description: 'Find the best Pokémon nature for your desired stat build. Shows all 25 natures and recommended EV spreads.',
};

export default function NaturesPage() {
  return <Suspense fallback={null}><NaturesClient /></Suspense>;
}
