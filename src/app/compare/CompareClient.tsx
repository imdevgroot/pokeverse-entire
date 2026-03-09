'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { PokemonDetail, TYPE_COLORS, getTypeEffectiveness } from '@/lib/types';
import { SMOGON_TIERS, TIER_COLORS } from '@/lib/smogon-tiers';
import CryButton from '@/components/CryButton';
import styles from './compare.module.css';

const STAT_ABBR: Record<string, string> = {
  hp: 'HP', attack: 'ATK', defense: 'DEF',
  'special-attack': 'SpA', 'special-defense': 'SpD', speed: 'SPD',
};

const STAT_COLORS: Record<string, string> = {
  hp: '#FF6B6B', attack: '#F08030', defense: '#F8D030',
  'special-attack': '#6890F0', 'special-defense': '#78C850', speed: '#F85888',
};

async function fetchPokemon(nameOrId: string): Promise<PokemonDetail | null> {
  try {
    const res = await fetch(`/api/pokemon-detail?id=${nameOrId}`);
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

export default function CompareClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const aParam = searchParams.get('a') ?? '';
  const bParam = searchParams.get('b') ?? '';

  const [pokemonA, setPokemonA] = useState<PokemonDetail | null>(null);
  const [pokemonB, setPokemonB] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [inputA, setInputA] = useState(aParam);
  const [inputB, setInputB] = useState(bParam);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!aParam && !bParam) return;
    setLoading(true);
    setError('');
    Promise.all([
      aParam ? fetchPokemon(aParam) : Promise.resolve(null),
      bParam ? fetchPokemon(bParam) : Promise.resolve(null),
    ]).then(([a, b]) => {
      setPokemonA(a);
      setPokemonB(b);
      if ((aParam && !a) || (bParam && !b)) setError('One or both Pokémon not found.');
      setLoading(false);
    });
  }, [aParam, bParam]);

  const handleCompare = () => {
    if (!inputA.trim() || !inputB.trim()) return;
    router.push(`/compare?a=${encodeURIComponent(inputA.trim().toLowerCase())}&b=${encodeURIComponent(inputB.trim().toLowerCase())}`);
  };

  const effAvsB = pokemonA && pokemonB
    ? getTypeEffectiveness(pokemonA.types, pokemonB.types) : null;
  const effBvsA = pokemonA && pokemonB
    ? getTypeEffectiveness(pokemonB.types, pokemonA.types) : null;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Link href="/" className={styles.backBtn}>← Back</Link>
        <h1 className={styles.title}>Pokémon Compare</h1>
        <p className={styles.subtitle}>Compare stats, types, and type advantage between any two Pokémon</p>
      </div>

      <div className={styles.searchArea}>
        <input
          className={styles.searchInput}
          value={inputA}
          onChange={(e) => setInputA(e.target.value)}
          placeholder="Pokémon A (name or #)"
          onKeyDown={(e) => e.key === 'Enter' && handleCompare()}
        />
        <span className={styles.vs}>VS</span>
        <input
          className={styles.searchInput}
          value={inputB}
          onChange={(e) => setInputB(e.target.value)}
          placeholder="Pokémon B (name or #)"
          onKeyDown={(e) => e.key === 'Enter' && handleCompare()}
        />
        <button className={styles.compareBtn} onClick={handleCompare}>
          Compare
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading && (
        <div className={styles.loading}>
          <div className={styles.skeleton} />
          <div className={styles.skeleton} />
        </div>
      )}

      {!loading && pokemonA && pokemonB && (
        <>
          <div className={styles.typeAdvSection}>
            <div className={styles.typeAdvCard}>
              <div className={styles.typeAdvTitle}>Type Matchup</div>
              <div className={styles.typeAdvRow}>
                <span className={styles.typeAdvName}>{pokemonA.name.replace(/-/g, ' ')}</span>
                <span className={styles.typeAdvMult} style={{
                  color: effAvsB! > 1 ? '#4ade80' : effAvsB! < 1 ? '#f87171' : 'var(--text-secondary)'
                }}>
                  {effAvsB === 0 ? 'Immune' : effAvsB! > 1 ? `${effAvsB}× Super Effective` : effAvsB! < 1 ? `${effAvsB}× Not Very Effective` : `${effAvsB}× Normal`}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>→ {pokemonB.name.replace(/-/g, ' ')}</span>
              </div>
              <div className={styles.typeAdvRow}>
                <span className={styles.typeAdvName}>{pokemonB.name.replace(/-/g, ' ')}</span>
                <span className={styles.typeAdvMult} style={{
                  color: effBvsA! > 1 ? '#4ade80' : effBvsA! < 1 ? '#f87171' : 'var(--text-secondary)'
                }}>
                  {effBvsA === 0 ? 'Immune' : effBvsA! > 1 ? `${effBvsA}× Super Effective` : effBvsA! < 1 ? `${effBvsA}× Not Very Effective` : `${effBvsA}× Normal`}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>→ {pokemonA.name.replace(/-/g, ' ')}</span>
              </div>
            </div>
          </div>

          <div className={styles.compareGrid}>
            <CompareCard pokemon={pokemonA} />

            <div className={styles.statsSection}>
              <div className={styles.statsSectionTitle}>Base Stats</div>
              {pokemonA.stats.map((statA) => {
                const statB = pokemonB.stats.find((s) => s.name === statA.name);
                const aVal = statA.value;
                const bVal = statB?.value ?? 0;
                const maxVal = Math.max(aVal, bVal, 100);
                return (
                  <div key={statA.name} className={styles.statCompRow}>
                    <div className={styles.statBarA}>
                      <div
                        className={styles.statFill}
                        style={{
                          width: `${(aVal / maxVal) * 100}%`,
                          background: STAT_COLORS[statA.name] ?? '#6890F0',
                          marginLeft: 'auto',
                        }}
                      />
                    </div>
                    <div className={styles.statMidLabel}>
                      <span className={aVal > bVal ? styles.winner : aVal < bVal ? styles.loser : ''}>{aVal}</span>
                      <span className={styles.statName}>{STAT_ABBR[statA.name] ?? statA.name}</span>
                      <span className={bVal > aVal ? styles.winner : bVal < aVal ? styles.loser : ''}>{bVal}</span>
                    </div>
                    <div className={styles.statBarB}>
                      <div
                        className={styles.statFill}
                        style={{
                          width: `${(bVal / maxVal) * 100}%`,
                          background: STAT_COLORS[statA.name] ?? '#6890F0',
                        }}
                      />
                    </div>
                  </div>
                );
              })}

              <div className={styles.bstRow}>
                {(() => {
                  const bstA = pokemonA.stats.reduce((a, s) => a + s.value, 0);
                  const bstB = pokemonB.stats.reduce((a, s) => a + s.value, 0);
                  return (
                    <>
                      <span className={bstA >= bstB ? styles.winner : styles.loser}>{bstA}</span>
                      <span className={styles.statName}>BST</span>
                      <span className={bstB >= bstA ? styles.winner : styles.loser}>{bstB}</span>
                    </>
                  );
                })()}
              </div>
            </div>

            <CompareCard pokemon={pokemonB} />
          </div>
        </>
      )}

      {!loading && !pokemonA && !pokemonB && !error && (
        <div className={styles.placeholder}>
          <h3>Compare any two Pokémon</h3>
          <p>Enter names or numbers above to start comparing stats and type advantages.</p>
          <div className={styles.examples}>
            <button onClick={() => { setInputA('charizard'); setInputB('blastoise'); }}>
              Charizard vs Blastoise
            </button>
            <button onClick={() => { setInputA('mewtwo'); setInputB('arceus'); }}>
              Mewtwo vs Arceus
            </button>
            <button onClick={() => { setInputA('pikachu'); setInputB('raichu'); }}>
              Pikachu vs Raichu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CompareCard({ pokemon }: { pokemon: PokemonDetail }) {
  const tier = SMOGON_TIERS[pokemon.id];
  return (
    <div className={styles.pokeCard}>
      <Link href={`/pokemon/${pokemon.id}`} className={styles.pokeLink}>
        <Image
          src={pokemon.sprites.official_artwork || pokemon.sprites.front_default}
          alt={pokemon.name}
          width={140}
          height={140}
          unoptimized
          loading="lazy"
          style={{ objectFit: 'contain', filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.4))' }}
        />
      </Link>
      <div className={styles.pokeName}>{pokemon.name.replace(/-/g, ' ')}</div>
      <div className={styles.pokeNumber}>#{String(pokemon.id).padStart(4, '0')}</div>
      <div className={styles.pokeTypes}>
        {pokemon.types.map((t) => (
          <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}>{t}</span>
        ))}
      </div>
      {tier && (
        <span className={styles.tierBadge} style={{ background: TIER_COLORS[tier] }}>
          {tier}
        </span>
      )}
      <CryButton pokemonId={pokemon.id} size="md" />
    </div>
  );
}
