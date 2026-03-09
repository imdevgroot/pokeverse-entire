import { fetchPokemonDetail } from '@/lib/api';
import { notFound } from 'next/navigation';
import PokemonDetailClient from './PokemonDetailClient';

export const revalidate = 3600;

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pokemon = await fetchPokemonDetail(parseInt(id));
  if (!pokemon) notFound();
  return <PokemonDetailClient pokemon={pokemon} />;
}
