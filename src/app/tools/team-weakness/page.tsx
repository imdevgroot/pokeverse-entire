import { Metadata } from 'next';
import TeamWeaknessClient from './TeamWeaknessClient';

export const metadata: Metadata = {
  title: 'Team Weakness Analyzer | PokéDex v2',
  description: 'Analyze your Pokémon team\'s collective defensive weaknesses and coverage gaps.',
};

export default function TeamWeaknessPage() {
  return <TeamWeaknessClient />;
}
