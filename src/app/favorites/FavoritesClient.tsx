'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TYPE_COLORS } from '@/lib/types';
import styles from './favorites.module.css';

interface FavPokemon {
  id: number;
  name: string;
  types: string[];
  sprite: string;
}

export default function FavoritesClient() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [pokemon, setPokemon] = useState<FavPokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pokeFavorites');
      if (saved) {
        const ids: number[] = JSON.parse(saved);
        setFavorites(ids);
      }
    } catch {}
  }, []);

  // Fetch pokemon data when favorites change
  useEffect(() => {
    if (favorites.length === 0) { setPokemon([]); return; }
    setLoading(true);
    fetch(`/api/pokemon-list?ids=${favorites.join(',')}`)
      .then(r => r.json())
      .then(data => {
        const list = data.pokemon ?? data;
        // Maintain original favorites order
        const sorted = favorites
          .map(id => list.find((p: any) => p.id === id))
          .filter(Boolean) as FavPokemon[];
        setPokemon(sorted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [favorites]);

  const removeFav = (id: number) => {
    const next = favorites.filter(f => f !== id);
    setFavorites(next);
    localStorage.setItem('pokeFavorites', JSON.stringify(next));
  };

  const clearAll = () => {
    setFavorites([]);
    setPokemon([]);
    localStorage.removeItem('pokeFavorites');
  };

  // Suggested EV spreads by role (based on primary type)
  const TYPE_SPREADS: Record<string, { evs: string; item: string; nature: string }> = {
    fire:     { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Choice Specs', nature: 'Timid' },
    water:    { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Leftovers',    nature: 'Modest' },
    grass:    { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Life Orb',     nature: 'Timid' },
    electric: { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Choice Specs', nature: 'Timid' },
    psychic:  { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Life Orb',     nature: 'Timid' },
    dragon:   { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Jolly' },
    fighting: { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Jolly' },
    ghost:    { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Life Orb',     nature: 'Timid' },
    dark:     { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Jolly' },
    steel:    { evs: '252 HP / 252 Def / 4 SpD',  item: 'Leftovers',    nature: 'Impish' },
    rock:     { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Adamant' },
    ground:   { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Adamant' },
    ice:      { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Life Orb',     nature: 'Timid' },
    poison:   { evs: '252 HP / 252 Def / 4 SpD',  item: 'Black Sludge', nature: 'Bold' },
    bug:      { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Jolly' },
    flying:   { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Jolly' },
    normal:   { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Choice Band',  nature: 'Jolly' },
    fairy:    { evs: '252 SpA / 4 SpD / 252 Spe', item: 'Choice Specs', nature: 'Timid' },
  };

  const showdownTeam = pokemon.slice(0, 6).map(p => {
    const name = p.name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const primaryType = (p.types[0] ?? 'normal').toLowerCase();
    const spread = TYPE_SPREADS[primaryType] ?? { evs: '252 Atk / 4 SpD / 252 Spe', item: 'Life Orb', nature: 'Hardy' };
    return [
      `${name} @ ${spread.item}`,
      `Ability: (placeholder — check Pokémon page)`,
      `EVs: ${spread.evs}`,
      `${spread.nature} Nature`,
      `- (move 1)`,
      `- (move 2)`,
      `- (move 3)`,
      `- (move 4)`,
    ].join('\n');
  }).join('\n\n');

  const teamBuilderUrl = `https://pokemon-team-nupeeks.vercel.app?team=${pokemon.slice(0, 6).map(p => p.name).join(',')}`;

  const copyShowdown = () => {
    navigator.clipboard.writeText(showdownTeam);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} /><div className={styles.dotYellow} /><div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>❤️ My Favorites</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Favorites</h1>
          <p className={styles.subtitle}>{favorites.length} saved Pokémon</p>
        </div>

        {favorites.length > 0 && (
          <div className={styles.actions}>
            <button className={styles.exportBtn} onClick={() => setShowModal(true)}>
              📋 Export as Team (Showdown)
            </button>
            <a href={teamBuilderUrl} target="_blank" rel="noopener noreferrer" className={styles.teamBuilderBtn}>
              🏟️ Open in Team Builder
            </a>
            <button className={styles.clearBtn} onClick={clearAll}>
              🗑️ Clear All
            </button>
          </div>
        )}

        {loading ? (
          <div className={styles.loadingGrid}>
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className={styles.skeletonCard} />)}
          </div>
        ) : favorites.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>💔</div>
            <p className={styles.emptyText}>No favorites yet!</p>
            <p className={styles.emptySubtext}>Tap the ❤️ button on any Pokémon card to add it here.</p>
            <Link href="/pokedex" className={styles.browseBtn}>Browse Pokémon</Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {pokemon.map(p => {
              const primaryType = p.types[0] ?? 'normal';
              return (
                <div key={p.id} className={styles.card} style={{ '--typeColor': TYPE_COLORS[primaryType] ?? '#888' } as React.CSSProperties}>
                  <button className={styles.removeBtn} onClick={() => removeFav(p.id)} title="Remove from favorites">✕</button>
                  <Link href={`/pokemon/${p.id}`} className={styles.cardLink}>
                    <div className={styles.cardNum}>#{String(p.id).padStart(4, '0')}</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`}
                      alt={p.name}
                      width={96} height={96}
                      className={styles.sprite}
                    />
                    <div className={styles.cardName}>{p.name.replace(/-/g, ' ')}</div>
                    <div className={styles.cardTypes}>
                      {p.types.map(t => (
                        <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? '#888' }}>{t}</span>
                      ))}
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Showdown Export Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Pokémon Showdown Team</h2>
              <button className={styles.modalClose} onClick={() => setShowModal(false)}>✕</button>
            </div>
            <p className={styles.modalSubtitle}>First 6 favorites as a Showdown-compatible team:</p>
            <pre className={styles.showdownCode}>{showdownTeam}</pre>
            <div className={styles.modalActions}>
              <button className={styles.copyBtn} onClick={copyShowdown}>
                {copied ? '✅ Copied!' : '📋 Copy to Clipboard'}
              </button>
              <a href={teamBuilderUrl} target="_blank" rel="noopener noreferrer" className={styles.teamBuilderBtn}>
                🏟️ Open in Team Builder
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
