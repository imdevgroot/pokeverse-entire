'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { TYPE_COLORS, ALL_TYPES } from '@/lib/types';
import styles from './speed-tiers.module.css';

interface SpeedEntry {
  id: number;
  name: string;
  types: string[];
  baseSpeed: number;
  sprite: string;
}

const GEN_RANGES: [number, number][] = [
  [1, 151], [152, 251], [252, 386], [387, 493],
  [494, 649], [650, 721], [722, 809], [810, 905], [906, 1025],
];

function calcSpeed(base: number): number {
  return Math.floor((2 * base + 31) * 50 / 100) + 5;
}

export default function SpeedTiersClient() {
  const searchParams = useSearchParams();
  const highlight = searchParams.get('highlight');

  const [pokemon, setPokemon] = useState<SpeedEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [search, setSearch] = useState('');
  const [genFilter, setGenFilter] = useState(0);
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    async function fetchAll() {
      setLoading(true);
      setLoadProgress(0);
      try {
        // Build all 1025 IDs
        const allIds: number[] = Array.from({ length: 1025 }, (_, i) => i + 1);
        const batchSize = 20;
        const batches: number[][] = [];
        for (let i = 0; i < allIds.length; i += batchSize) batches.push(allIds.slice(i, i + batchSize));

        // Fetch all batches in parallel
        let loaded = 0;
        const batchResults = await Promise.all(
          batches.map(async (ids) => {
            const res = await fetch(`/api/pokemon-list?ids=${ids.join(',')}`);
            const data = await res.json();
            const list = data.pokemon ?? data;
            loaded += ids.length;
            setLoadProgress(loaded);
            return list.map((p: any) => ({
              id: p.id,
              name: p.name,
              types: p.types,
              baseSpeed: p.baseSpeed ?? 0,
              sprite: p.sprite ?? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`,
            }));
          })
        );

        const allPokemon: SpeedEntry[] = batchResults.flat();
        allPokemon.sort((a, b) => b.baseSpeed - a.baseSpeed);
        setPokemon(allPokemon);
        setLoadProgress(0); // Clear progress bar
      } catch {}
      setLoading(false);
    }
    fetchAll();
  }, []);

  const filtered = useMemo(() => {
    return pokemon.filter(p => {
      if (p.baseSpeed === 0) return false;
      if (search && !p.name.replace(/-/g, ' ').toLowerCase().includes(search.toLowerCase())) return false;
      if (genFilter > 0) {
        const [min, max] = GEN_RANGES[genFilter - 1];
        if (p.id < min || p.id > max) return false;
      }
      if (typeFilter && !p.types.includes(typeFilter)) return false;
      return true;
    });
  }, [pokemon, search, genFilter, typeFilter]);

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} /><div className={styles.dotYellow} /><div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>⚡ Speed Tiers</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Speed Tiers</h1>
          <p className={styles.subtitle}>All Pokémon ranked by base Speed at level 50 (31 IVs, 0 EVs, neutral nature)</p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search Pokémon…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className={styles.genPills}>
            <button className={`${styles.pill} ${genFilter === 0 ? styles.pillActive : ''}`} onClick={() => setGenFilter(0)}>All</button>
            {Array.from({ length: 9 }, (_, i) => i + 1).map(g => (
              <button key={g} className={`${styles.pill} ${genFilter === g ? styles.pillActive : ''}`} onClick={() => setGenFilter(g)}>Gen {g}</button>
            ))}
          </div>
          <div className={styles.typePills}>
            <button className={`${styles.pill} ${typeFilter === '' ? styles.pillActive : ''}`} onClick={() => setTypeFilter('')}>All Types</button>
            {ALL_TYPES.map(t => (
              <button
                key={t}
                className={`${styles.pill} ${typeFilter === t ? styles.pillActive : ''}`}
                style={typeFilter === t ? { background: TYPE_COLORS[t], borderColor: TYPE_COLORS[t], color: '#fff' } : { borderColor: TYPE_COLORS[t] + '66', color: TYPE_COLORS[t] }}
                onClick={() => setTypeFilter(prev => prev === t ? '' : t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className={styles.loadingText}>
            <div>Loading {loadProgress} / 1025 Pokémon…</div>
            <div style={{ marginTop: 12, background: 'rgba(255,255,255,0.08)', borderRadius: 8, overflow: 'hidden', height: 8 }}>
              <div style={{ background: '#4fc3f7', height: '100%', width: `${(loadProgress / 1025) * 100}%`, transition: 'width 0.3s', borderRadius: 8 }} />
            </div>
          </div>
        ) : (
          <>
            <div className={styles.countLabel}>{filtered.length} Pokémon</div>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th></th>
                    <th>Name</th>
                    <th>Types</th>
                    <th>Base Spd</th>
                    <th>Lv50 Spd</th>
                    <th title="+Speed nature (×1.1)">+Nature</th>
                    <th title="Choice Scarf (×1.5)">Scarf</th>
                    <th title="Tailwind (×2.0)">Tailwind</th>
                    <th title="+2 Speed stage (×2.5)">+2</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => {
                    const spd = calcSpeed(p.baseSpeed);
                    const isHighlighted = highlight && p.name === highlight;
                    return (
                      <tr key={p.id} className={`${styles.row} ${isHighlighted ? styles.highlighted : ''}`}>
                        <td className={styles.rank}>{i + 1}</td>
                        <td>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.sprite} alt={p.name} width={36} height={36} style={{ imageRendering: 'pixelated' }} />
                        </td>
                        <td>
                          <Link href={`/pokemon/${p.id}`} className={styles.nameLink}>
                            {p.name.replace(/-/g, ' ')}
                          </Link>
                        </td>
                        <td>
                          <div className={styles.types}>
                            {p.types.map(t => (
                              <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? '#888' }}>{t}</span>
                            ))}
                          </div>
                        </td>
                        <td className={styles.statCell}>{p.baseSpeed}</td>
                        <td className={styles.statCell}>{spd}</td>
                        <td className={styles.statCell}>{Math.floor(spd * 1.1)}</td>
                        <td className={styles.statCell}>{Math.floor(spd * 1.5)}</td>
                        <td className={styles.statCell}>{Math.floor(spd * 2.0)}</td>
                        <td className={styles.statCell}>{Math.floor(spd * 2.5)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
