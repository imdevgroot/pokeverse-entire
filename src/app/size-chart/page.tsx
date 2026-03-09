import { Metadata } from 'next';
import SizeChartClient from './SizeChartClient';

export const metadata: Metadata = {
  title: 'Size Comparison | PokéDex v2',
  description: 'Compare Pokémon heights and sizes side by side with a human silhouette for reference.',
};

export default function SizeChartPage() {
  return <SizeChartClient />;
}
