import { Metadata } from 'next';
import TypeChartClient from './TypeChartClient';

export const metadata: Metadata = {
  title: 'Type Chart | PokéDex v2',
  description: 'Full 18×18 Pokémon type matchup chart with dual type calculator',
};

export default function TypeChartPage() {
  return <TypeChartClient />;
}
