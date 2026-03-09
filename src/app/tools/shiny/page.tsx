import { Suspense } from 'react';
import ShinyClient from './ShinyClient';

export const metadata = {
  title: 'Shiny Rate Calculator — PokéDex v2',
  description: 'Calculate your shiny Pokémon odds using different hunting methods. Find expected encounters and cumulative probability.',
};

export default function ShinyPage() {
  return <Suspense fallback={null}><ShinyClient /></Suspense>;
}
