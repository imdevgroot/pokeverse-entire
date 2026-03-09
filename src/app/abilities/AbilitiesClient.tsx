'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './abilities.module.css';

interface Ability {
  id: number;
  name: string;
  shortEffect: string;
  fullEffect: string;
  hiddenCount: number;
  regularCount: number;
  pokemon: { name: string; id: number; isHidden: boolean }[];
}

interface AbilityListItem {
  name: string;
  url: string;
}

function getPokemonId(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
}

function AbilityCard({ item, expanded, onToggle }: {
  item: AbilityListItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [detail, setDetail] = useState<Ability | null>(null);
  const [loading, setLoading] = useState(false);
  const id = getPokemonId(item.url);

  useEffect(() => {
    if (!expanded || detail) return;
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/ability/${id}`)
      .then(r => r.json())
      .then(data => {
        const enEntries = (data.effect_entries ?? []).filter((e: any) => e.language.name === 'en');
        const shortEffect = enEntries[0]?.short_effect ?? '';
        const fullEffect = enEntries[0]?.effect ?? '';
        const pokemon = (data.pokemon ?? []).map((p: any) => {
          const pid = getPokemonId(p.pokemon.url);
          return { name: p.pokemon.name, id: pid, isHidden: p.is_hidden };
        });
        const hiddenCount = pokemon.filter((p: any) => p.isHidden).length;
        const regularCount = pokemon.filter((p: any) => !p.isHidden).length;
        setDetail({ id, name: data.name, shortEffect, fullEffect, hiddenCount, regularCount, pokemon });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [expanded, id, detail]);

  const displayName = item.name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className={`${styles.abilityCard} ${expanded ? styles.expanded : ''}`}>
      <div className={styles.cardHeader} onClick={onToggle}>
        <div className={styles.cardMain}>
          <span className={styles.abilityName}>{displayName}</span>
          {detail && (
            <div className={styles.badges}>
              {detail.hiddenCount > 0 && (
                <span className={styles.hiddenBadge}>Hidden for {detail.hiddenCount} Pokémon</span>
              )}
              {detail.regularCount > 0 && (
                <span className={styles.regularBadge}>Regular for {detail.regularCount} Pokémon</span>
              )}
            </div>
          )}
          {!detail && !loading && (
            <span className={styles.shortEffectPlaceholder}>Click to load details</span>
          )}
          {loading && <span className={styles.shortEffectPlaceholder}>Loading…</span>}
          {detail && !expanded && (
            <p className={styles.shortEffect}>{detail.shortEffect}</p>
          )}
        </div>
        <span className={styles.chevron}>{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && detail && (
        <div className={styles.cardBody}>
          {detail.shortEffect && (
            <p className={styles.effectText}>{detail.shortEffect}</p>
          )}
          {detail.fullEffect && detail.fullEffect !== detail.shortEffect && (
            <p className={styles.fullEffectText}>{detail.fullEffect}</p>
          )}
          {detail.pokemon.length > 0 && (
            <div className={styles.pokemonSection}>
              <h4 className={styles.pokemonSectionTitle}>Pokémon with this ability ({detail.pokemon.length})</h4>
              <div className={styles.pokemonGrid}>
                {detail.pokemon.slice(0, 48).map((p) => (
                  <Link key={p.id} href={`/pokemon/${p.id}`} className={styles.pokemonEntry}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
                      alt={p.name}
                      width={48}
                      height={48}
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <span className={styles.pokemonEntryName}>{p.name.replace(/-/g, ' ')}</span>
                    {p.isHidden && <span className={styles.hiddenTag}>Hidden</span>}
                  </Link>
                ))}
              </div>
              {detail.pokemon.length > 48 && (
                <p className={styles.moreText}>+ {detail.pokemon.length - 48} more Pokémon</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AbilitiesClient() {
  const [abilityList, setAbilityList] = useState<AbilityListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadAbilities = () => {
    setLoading(true); setLoadError(false);
    fetch('https://pokeapi.co/api/v2/ability?limit=400', { next: { revalidate: 86400 } } as RequestInit)
      .then(r => r.json())
      .then(data => { setAbilityList(data.results ?? []); setLoading(false); })
      .catch(() => { setLoading(false); setLoadError(true); });
  };

  useEffect(() => { loadAbilities(); }, []);

  const filtered = abilityList.filter(a =>
    a.name.replace(/-/g, ' ').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      {/* Red top bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} />
            <div className={styles.dotYellow} />
            <div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>Abilities Database</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Abilities Database</h1>
          <p className={styles.subtitle}>{abilityList.length} abilities</p>
        </div>

        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="7.5" cy="7.5" r="6" stroke="#7a8aa0" strokeWidth="1.5" />
            <path d="M12 12l4 4" stroke="#7a8aa0" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search abilities…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {loadError && (
          <div style={{ background: '#1a0a0a', border: '1px solid #ef4444', borderRadius: 12, padding: '32px 24px', textAlign: 'center', marginBottom: 16 }}>
            <p style={{ color: '#ef4444', fontWeight: 700, marginBottom: 12 }}>Failed to load abilities data</p>
            <button onClick={loadAbilities} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 8, color: '#ef4444', cursor: 'pointer', padding: '8px 20px', fontWeight: 700 }}>Retry</button>
          </div>
        )}
        {loading ? (
          <div className={styles.loadingGrid}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={styles.skeletonCard} />
            ))}
          </div>
        ) : (
          <>
            <div className={styles.countLabel}>{filtered.length} abilities</div>
            <div className={styles.cardGrid}>
              {filtered.map(item => (
                <AbilityCard
                  key={item.name}
                  item={item}
                  expanded={expandedId === item.name}
                  onToggle={() => setExpandedId(prev => prev === item.name ? null : item.name)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
