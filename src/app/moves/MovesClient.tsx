'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ALL_TYPES, TYPE_COLORS } from '@/lib/types';
import styles from './moves.module.css';

interface Move {
  id: number;
  name: string;
  type: string;
  category: string;
  power: number | null;
  accuracy: number | null;
  pp: number | null;
  effect: string;
  generation: string;
}

interface MoveDetail extends Move {
  description: string;
  learnedBy: { name: string; id: number }[];
}

const GEN_OPTIONS = [
  { label: 'Gen I', value: 'gen-i' },
  { label: 'Gen II', value: 'gen-ii' },
  { label: 'Gen III', value: 'gen-iii' },
  { label: 'Gen IV', value: 'gen-iv' },
  { label: 'Gen V', value: 'gen-v' },
  { label: 'Gen VI', value: 'gen-vi' },
  { label: 'Gen VII', value: 'gen-vii' },
  { label: 'Gen VIII', value: 'gen-viii' },
  { label: 'Gen IX', value: 'gen-ix' },
];

const SORT_OPTIONS = [
  { label: 'Name (A–Z)', value: 'name' },
  { label: 'Power ↓', value: 'power' },
  { label: 'Accuracy ↓', value: 'accuracy' },
  { label: 'PP ↓', value: 'pp' },
];

function PhysicalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" y1="19" x2="19" y2="13" />
      <line x1="16" y1="22" x2="22" y2="16" />
    </svg>
  );
}

function SpecialIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function StatusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  physical: <PhysicalIcon />,
  special: <SpecialIcon />,
  status: <StatusIcon />,
};

const CATEGORY_COLORS: Record<string, string> = {
  physical: '#f97316',
  special: '#60a5fa',
  status: '#94a3b8',
};

function sortMoves(moves: Move[], sortBy: string): Move[] {
  const sorted = [...moves];
  if (sortBy === 'name') return sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'power') return sorted.sort((a, b) => (b.power ?? -1) - (a.power ?? -1));
  if (sortBy === 'accuracy') return sorted.sort((a, b) => (b.accuracy ?? -1) - (a.accuracy ?? -1));
  if (sortBy === 'pp') return sorted.sort((a, b) => (b.pp ?? -1) - (a.pp ?? -1));
  return sorted;
}

function MoveCard({ move, expanded, onToggle }: {
  move: Move;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [detail, setDetail] = useState<MoveDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const typeColor = TYPE_COLORS[move.type] ?? '#A8A878';
  const catColor = CATEGORY_COLORS[move.category] ?? '#94a3b8';

  useEffect(() => {
    if (!expanded || detail) return;
    setLoadingDetail(true);
    fetch(`https://pokeapi.co/api/v2/move/${move.id}`)
      .then((r) => r.json())
      .then((data) => {
        const allLearned = (data.learned_by_pokemon ?? []).map((p: any) => {
          const parts = p.url.split('/').filter(Boolean);
          const id = parseInt(parts[parts.length - 1]);
          return { name: p.name, id };
        }).filter((p: { id: number }) => p.id <= 10000);
        setDetail({
          ...move,
          description:
            data.flavor_text_entries?.find((e: any) => e.language.name === 'en')?.flavor_text?.replace(/\f|\n/g, ' ') ?? '',
          learnedBy: allLearned,
        });
      })
      .catch(() => {})
      .finally(() => setLoadingDetail(false));
  }, [expanded, move, detail]);

  const displayName = move.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div
      className={`${styles.moveCard} ${expanded ? styles.moveCardExpanded : ''}`}
      style={{ '--type-color': typeColor } as React.CSSProperties}
    >
      <div className={styles.moveCardInner} onClick={onToggle}>
        {/* Left: type badge + category icon */}
        <div className={styles.moveCardLeft}>
          <span className={styles.moveTypeBadge} style={{ background: typeColor }}>
            {move.type}
          </span>
          <span className={styles.moveCategoryIcon} style={{ color: catColor }} title={move.category}>
            {CATEGORY_ICONS[move.category] ?? '?'}
          </span>
        </div>
        {/* Right: name + stats + effect */}
        <div className={styles.moveCardRight}>
          <div className={styles.moveCardName}>{displayName}</div>
          <div className={styles.moveCardStats}>
            <span className={styles.moveStat}>
              <span className={styles.moveStatLabel}>PWR</span>
              <span className={styles.moveStatValue}>{move.power ?? '—'}</span>
            </span>
            <span className={styles.moveStatDivider} />
            <span className={styles.moveStat}>
              <span className={styles.moveStatLabel}>ACC</span>
              <span className={styles.moveStatValue}>{move.accuracy != null ? `${move.accuracy}%` : '—'}</span>
            </span>
            <span className={styles.moveStatDivider} />
            <span className={styles.moveStat}>
              <span className={styles.moveStatLabel}>PP</span>
              <span className={styles.moveStatValue}>{move.pp ?? '—'}</span>
            </span>
            {move.generation && (
              <>
                <span className={styles.moveStatDivider} />
                <span className={styles.moveGenBadge}>{move.generation.toUpperCase()}</span>
              </>
            )}
          </div>
          {move.effect && (
            <p className={styles.moveCardEffect}>
              {move.effect.replace(/\$effect_chance/g, '').trim()}
            </p>
          )}
        </div>
        <div className={styles.moveExpandChevron}>{expanded ? '▲' : '▼'}</div>
      </div>

      {expanded && (
        <div className={styles.moveExpanded}>
          {loadingDetail ? (
            <div className={styles.moveDetailLoading}>Loading…</div>
          ) : (
            <>
              {detail?.description && (
                <p className={styles.moveDetailDesc}>{detail.description}</p>
              )}
              {detail?.learnedBy && detail.learnedBy.length > 0 && (
                <div className={styles.moveLearnedBy}>
                  <span className={styles.moveLearnedByLabel}>
                    Pokémon that learn this move ({detail.learnedBy.length})
                  </span>
                  <div className={styles.moveLearnedBySprites}>
                    {detail.learnedBy.slice(0, 24).map((p) => (
                      <Link
                        key={p.id}
                        href={`/pokemon/${p.id}`}
                        className={styles.learnedByPoke}
                        title={p.name.replace(/-/g, ' ')}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
                          alt={p.name}
                          width={40}
                          height={40}
                          style={{ imageRendering: 'pixelated' }}
                        />
                        <span className={styles.learnedByName}>{p.name.replace(/-/g, ' ')}</span>
                      </Link>
                    ))}
                  </div>
                  {detail.learnedBy.length > 24 && (
                    <p style={{ color: '#7a8aa0', fontSize: '0.82rem', marginTop: '8px' }}>
                      + {detail.learnedBy.length - 24} more Pokémon learn this move
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonLeft} />
      <div className={styles.skeletonRight}>
        <div className={styles.skeletonName} />
        <div className={styles.skeletonStats} />
        <div className={styles.skeletonEffect} />
      </div>
    </div>
  );
}

export default function MovesClient() {
  const [moves, setMoves] = useState<Move[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [genFilter, setGenFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [expandedMove, setExpandedMove] = useState<number | null>(null);
  const [pendingSearch, setPendingSearch] = useState('');
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const fetchMoves = useCallback(async (off: number, q: string, t: string, cat: string, gen: string, append = false) => {
    if (off === 0) setLoading(true);
    else setLoadingMore(true);
    try {
      const params = new URLSearchParams({
        limit: '40',
        offset: String(off),
        ...(q ? { search: q } : {}),
        ...(t ? { type: t } : {}),
        ...(cat ? { category: cat } : {}),
        ...(gen ? { gen } : {}),
      });
      const res = await fetch(`/api/moves?${params}`);
      const data = await res.json();
      const newMoves = data.moves ?? [];
      if (append) {
        setMoves((prev) => [...prev, ...newMoves]);
      } else {
        setMoves(newMoves);
      }
      setTotal(data.total ?? 0);
      setOffset(off + newMoves.length);
    } catch {}
    setLoading(false);
    setLoadingMore(false);
  }, []);

  useEffect(() => {
    setOffset(0);
    fetchMoves(0, pendingSearch, typeFilter, categoryFilter, genFilter);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingSearch, typeFilter, categoryFilter, genFilter]);

  const handleSearch = (val: string) => {
    setSearch(val);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => setPendingSearch(val), 400);
  };

  const displayedMoves = sortMoves(moves, sortBy);
  const hasMore = offset < total;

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
          <span className={styles.topBarTitle}>Moves Database</span>
        </div>
        <div className={styles.topBarRight}>
          <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
        </div>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Moves Database</h1>
          <p className={styles.subtitle}>
            {total.toLocaleString()} moves
            {typeFilter ? ` · ${typeFilter.charAt(0).toUpperCase() + typeFilter.slice(1)} type` : ''}
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          {/* Search + sort row */}
          <div className={styles.searchRow}>
            <input
              type="search"
              placeholder="Search moves…"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className={styles.searchInput}
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={styles.sortSelect}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Category pills */}
          <div className={styles.categoryPills}>
            {['', 'physical', 'special', 'status'].map((cat) => {
              const label = cat === '' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1);
              const isActive = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  className={`${styles.catPill} ${isActive ? styles.catPillActive : ''}`}
                  onClick={() => { setCategoryFilter(cat); setOffset(0); }}
                  style={isActive && cat !== '' ? {
                    background: CATEGORY_COLORS[cat],
                    borderColor: CATEGORY_COLORS[cat],
                    color: '#05071a',
                  } : {}}
                >
                  {cat !== '' && (
                    <span className={styles.catPillIcon} style={{ color: isActive ? '#05071a' : CATEGORY_COLORS[cat] }}>
                      {CATEGORY_ICONS[cat]}
                    </span>
                  )}
                  {label}
                </button>
              );
            })}
          </div>

          {/* Type filter pills */}
          <div className={styles.typeFilterRow}>
            {ALL_TYPES.map((t) => {
              const isActive = typeFilter === t;
              const color = TYPE_COLORS[t];
              return (
                <button
                  key={t}
                  className={`${styles.typePill} ${isActive ? styles.typePillActive : ''}`}
                  style={{
                    borderColor: color,
                    background: isActive ? color : `${color}33`,
                    color: isActive ? '#fff' : color,
                  }}
                  onClick={() => { setTypeFilter((prev) => prev === t ? '' : t); setOffset(0); }}
                >
                  {t}
                </button>
              );
            })}
          </div>

          {/* Gen filter pills */}
          <div className={styles.genFilterRow}>
            <span className={styles.genLabel}>Gen:</span>
            {GEN_OPTIONS.map((g) => (
              <button
                key={g.value}
                className={`${styles.genPill} ${genFilter === g.value ? styles.genPillActive : ''}`}
                onClick={() => { setGenFilter((prev) => prev === g.value ? '' : g.value); setOffset(0); }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Move cards */}
        {loading ? (
          <div className={styles.cardGrid}>
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : displayedMoves.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⚡</div>
            <p className={styles.emptyText}>No moves found. Try a different filter.</p>
          </div>
        ) : (
          <div className={styles.cardGrid}>
            {displayedMoves.map((move) => (
              <MoveCard
                key={move.id}
                move={move}
                expanded={expandedMove === move.id}
                onToggle={() => setExpandedMove((prev) => prev === move.id ? null : move.id)}
              />
            ))}
          </div>
        )}

        {hasMore && !loading && (
          <div className={styles.loadMoreRow}>
            <button
              className={styles.loadMoreBtn}
              onClick={() => fetchMoves(offset, pendingSearch, typeFilter, categoryFilter, genFilter, true)}
              disabled={loadingMore}
            >
              {loadingMore ? 'Loading…' : `Load More Moves (${total - offset} remaining)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
