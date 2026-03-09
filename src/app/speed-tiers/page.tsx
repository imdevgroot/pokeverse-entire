import { Suspense } from 'react';
import SpeedTiersClient from './SpeedTiersClient';

export const metadata = {
  title: 'Speed Tiers — All Pokémon Ranked by Speed — PokéDex v2',
  description: 'See all Pokémon ranked by base Speed stat. Includes speed with Choice Scarf, +Speed nature, and stage boosts at level 50.',
};

export default function SpeedTiersPage() {
  return <Suspense fallback={null}><SpeedTiersClient /></Suspense>;
}
