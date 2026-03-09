'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PokemonListItem, TYPE_COLORS, ALL_TYPES, GENERATIONS, TYPE_CHART } from '@/lib/types';
import { SMOGON_TIERS, TIER_COLORS } from '@/lib/smogon-tiers';
import styles from './pokedex.module.css';

const PAGE_SIZE = 40;

const GEN_RANGES: Record<number, [number, number]> = {
  1: [1, 151],
  2: [152, 251],
  3: [252, 386],
  4: [387, 493],
  5: [494, 649],
  6: [650, 721],
  7: [722, 809],
  8: [810, 905],
  9: [906, 1025],
};

const ARTWORK_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

// Speaker SVG icon
function SpeakerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// Heart SVG icon
function HeartIcon({ filled }: { filled?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill={filled ? '#c9a84c' : 'none'}
        stroke={filled ? '#c9a84c' : 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface PokemonCardProps {
  p: PokemonListItem;
  onNavigate: (id: number) => void;
  favorites: Set<number>;
  onToggleFav: (id: number) => void;
  index?: number;
}

function PokemonCard({ p, onNavigate, favorites, onToggleFav, index = 0 }: PokemonCardProps) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const primaryType = p.types[0] ?? 'normal';
  const glowColor = TYPE_COLORS[primaryType] ?? '#A8A878';
  const tier = SMOGON_TIERS[p.id];
  const tierColor = tier ? (TIER_COLORS[tier] ?? '#888') : null;
  const artworkSrc = `${ARTWORK_BASE}/${p.id}.png`;
  const isFav = favorites.has(p.id);

  const delay = Math.min(index * 30, 500);
  const cardStyle = hovered
    ? {
        borderColor: `${glowColor}70`,
        boxShadow: `0 0 24px ${glowColor}30, 0 8px 20px rgba(0,0,0,0.5)`,
        transform: 'translateY(-5px)',
        animationDelay: `${delay}ms`,
      }
    : {
        borderColor: `${glowColor}25`,
        animationDelay: `${delay}ms`,
      };

  return (
    <div
      className={styles.card}
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate(p.id)}
    >
      {/* Top row: number + tier | icons */}
      <div className={styles.cardTopRow} style={{ position: 'relative', zIndex: 1 }}>
        <div className={styles.cardTopLeft}>
          <span className={styles.cardNumber}>#{String(p.id).padStart(4, '0')}</span>
          {tier && (
            <span className={styles.tierBadge} style={{ background: tierColor + '22', color: tierColor!, borderColor: tierColor + '55' }}>
              {tier}
            </span>
          )}
        </div>
        <div className={styles.cardTopRight}>
          <button
            className={`${styles.cardIconBtn} ${playing ? styles.cardIconBtnPlaying : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              if (playing) return;
              setPlaying(true);
              const url = `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${p.id}.ogg`;
              try {
                const audio = new Audio(url);
                audio.play().catch(() => {});
                audio.addEventListener('ended', () => setPlaying(false));
                audio.addEventListener('error', () => setPlaying(false));
              } catch { setPlaying(false); }
            }}
            title="Pokémon cry"
          >
            <SpeakerIcon />
          </button>
          <button
            className={`${styles.cardIconBtn} ${isFav ? styles.cardIconBtnFav : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleFav(p.id); }}
            title="Favorite"
          >
            <HeartIcon filled={isFav} />
          </button>
        </div>
      </div>

      {/* Type gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 16, pointerEvents: 'none',
        background: `linear-gradient(160deg, transparent 35%, ${glowColor}1a 100%)`,
        zIndex: 0,
      }} />

      {/* Sprite */}
      <div className={styles.cardSprite} style={{
        background: `radial-gradient(ellipse at center, ${glowColor}28 0%, transparent 68%)`,
      }}>
        <Image
          src={artworkSrc}
          alt={p.name}
          width={108}
          height={108}
          unoptimized
          loading="lazy"
          onError={(e) => {
            // fallback to regular sprite
            const img = e.currentTarget as HTMLImageElement;
            if (img.src !== p.sprite && p.sprite) img.src = p.sprite;
          }}
        />
      </div>

      {/* Name */}
      <div className={styles.cardName}>{p.name.replace(/-/g, ' ')}</div>

      {/* Type badges */}
      <div className={styles.cardTypes}>
        {p.types.map((t) => (
          <span
            key={t}
            className={styles.typePill}
            style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* BST on hover */}
      <div className={`${styles.cardBst} ${hovered ? styles.cardBstVisible : ''}`}>
        BST: {p.baseStatTotal}
      </div>
    </div>
  );
}

// All IDs for a given type (fetched from PokéAPI), null = not in type-mode
type TypeIds = number[] | null;

export default function PokedexDevice() {
  const router = useRouter();
  // Normal paginated list
  const [pokemon, setPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gen, setGen] = useState(0);
  const [typeFilter, setTypeFilter] = useState('');
  const [serverOffset, setServerOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [total, setTotal] = useState(1025);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [loadError, setLoadError] = useState(false);

  // Full name list for global search
  const [fullNameList, setFullNameList] = useState<{ name: string; url: string }[]>([]);
  const [searchResults, setSearchResults] = useState<PokemonListItem[] | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null);
  const searchAbortRef = useRef<AbortController | null>(null);

  // Type-filter mode state
  const [typeIds, setTypeIds] = useState<TypeIds>(null); // all IDs for current type
  const [typeLoading, setTypeLoading] = useState(false);
  const [typeDisplayed, setTypeDisplayed] = useState<PokemonListItem[]>([]); // rendered cards
  const [typeOffset, setTypeOffset] = useState(0); // how many IDs shown so far
  const [typeLoadingMore, setTypeLoadingMore] = useState(false);

  // Filter panel toggle state
  const [genOpen, setGenOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);

  // Gen-filter mode state
  const [genDisplayed, setGenDisplayed] = useState<PokemonListItem[]>([]);
  const [genLoading, setGenLoading] = useState(false);
  const [genOffset, setGenOffset] = useState(0);
  const [genLoadingMore, setGenLoadingMore] = useState(false);

  // BST filter
  const [bstMin, setBstMin] = useState(0);
  const [bstMax, setBstMax] = useState(780);
  const [bstActive, setBstActive] = useState(false);



  // Scroll position memory — restore scroll after navigating back
  useEffect(() => {
    const saved = sessionStorage.getItem('pokedex-scroll');
    if (saved) {
      setTimeout(() => window.scrollTo(0, parseInt(saved, 10)), 100);
      sessionStorage.removeItem('pokedex-scroll');
    }
  }, []);

  // Initial load of paginated list + full name list for search
  useEffect(() => {
    setLoading(true);
    setLoadError(false);
    fetch(`/api/pokemon-list?limit=${PAGE_SIZE}&offset=0`)
      .then((r) => r.json())
      .then((data) => {
        const list = data.pokemon ?? data;
        setPokemon(list);
        setTotal(data.total ?? 1025);
        setServerOffset(list.length);
        setHasMore(list.length < (data.total ?? 1025));
        setLoading(false);
      })
      .catch(() => { setLoading(false); setLoadError(true); });

    // Fetch full name list for comprehensive search (very lightweight ~50kb)
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0')
      .then((r) => r.json())
      .then((data) => setFullNameList(data.results ?? []))
      .catch(() => {});
  }, []);

  // When typeFilter or gen changes, fetch type data
  useEffect(() => {
    if (!typeFilter) {
      setTypeIds(null);
      setTypeDisplayed([]);
      setTypeOffset(0);
      return;
    }
    setTypeLoading(true);
    setTypeIds(null);
    setTypeDisplayed([]);
    setTypeOffset(0);
    fetch(`https://pokeapi.co/api/v2/type/${typeFilter}`)
      .then((r) => r.json())
      .then(async (data) => {
        const allIds: number[] = (data.pokemon as { pokemon: { url: string } }[])
          .map(({ pokemon }) => {
            const parts = pokemon.url.split('/').filter(Boolean);
            return parseInt(parts[parts.length - 1], 10);
          })
          .filter((id) => {
            if (id > 10000) return false; // exclude form entries
            if (gen > 0) {
              const [min, max] = GEN_RANGES[gen];
              return id >= min && id <= max;
            }
            return true;
          })
          .sort((a, b) => a - b);

        setTypeIds(allIds);

        // Load first batch
        const firstBatch = allIds.slice(0, PAGE_SIZE);
        if (firstBatch.length === 0) {
          setTypeDisplayed([]);
          setTypeOffset(0);
          setTypeLoading(false);
          return;
        }
        const res = await fetch(`/api/pokemon-list?ids=${firstBatch.join(',')}`);
        const listData = await res.json();
        const list: PokemonListItem[] = listData.pokemon ?? listData;
        // Sort by ID order
        list.sort((a, b) => a.id - b.id);
        setTypeDisplayed(list);
        setTypeOffset(firstBatch.length);
        setTypeLoading(false);
      })
      .catch(() => setTypeLoading(false));
  }, [typeFilter, gen]);

  // Gen filter mode: fetch by ID range
  useEffect(() => {
    if (gen === 0 || typeFilter) {
      setGenDisplayed([]);
      setGenOffset(0);
      return;
    }
    setGenLoading(true);
    setGenDisplayed([]);
    setGenOffset(0);
    const [min, max] = GEN_RANGES[gen];
    const allIds: number[] = [];
    for (let i = min; i <= max; i++) allIds.push(i);
    const firstBatch = allIds.slice(0, PAGE_SIZE);
    fetch(`/api/pokemon-list?ids=${firstBatch.join(',')}`)
      .then((r) => r.json())
      .then((data) => {
        const list: PokemonListItem[] = (data.pokemon ?? data).sort((a: PokemonListItem, b: PokemonListItem) => a.id - b.id);
        setGenDisplayed(list);
        setGenOffset(firstBatch.length);
        setGenLoading(false);
      })
      .catch(() => setGenLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gen, typeFilter]);

  const loadMoreGen = useCallback(async () => {
    if (genLoadingMore || gen === 0 || typeFilter) return;
    setGenLoadingMore(true);
    const [min, max] = GEN_RANGES[gen];
    const allIds: number[] = [];
    for (let i = min; i <= max; i++) allIds.push(i);
    const nextBatch = allIds.slice(genOffset, genOffset + PAGE_SIZE);
    if (nextBatch.length === 0) { setGenLoadingMore(false); return; }
    try {
      const res = await fetch(`/api/pokemon-list?ids=${nextBatch.join(',')}`);
      const data = await res.json();
      const list: PokemonListItem[] = (data.pokemon ?? data).sort((a: PokemonListItem, b: PokemonListItem) => a.id - b.id);
      setGenDisplayed((prev) => [...prev, ...list]);
      setGenOffset((prev) => prev + nextBatch.length);
    } catch {}
    setGenLoadingMore(false);
  }, [gen, genOffset, genLoadingMore, typeFilter]);

  // Global search across all 1025 Pokémon (also works when gen/type filter is active)
  useEffect(() => {
    if (!search) {
      setSearchResults(null);
      return;
    }

    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(async () => {
      const q = search.toLowerCase();
      const matched = fullNameList.filter((p) => {
        const idStr = p.url.split('/').filter(Boolean).pop() ?? '';
        const id = parseInt(idStr, 10);
        if (isNaN(id) || id > 1025) return false;
        // Apply gen filter
        if (gen > 0) {
          const [min, max] = GEN_RANGES[gen];
          if (id < min || id > max) return false;
        }
        const nameMatch = p.name.replace(/-/g, ' ').toLowerCase().includes(q);
        const numMatch = idStr.includes(q);
        return nameMatch || numMatch;
      });

      if (matched.length === 0) {
        setSearchResults([]);
        return;
      }

      setSearchLoading(true);
      try {
        const topMatched = matched.slice(0, 40);
        const ids = topMatched.map((p) => {
          const parts = p.url.split('/').filter(Boolean);
          return parts[parts.length - 1];
        });
        // Cancel any in-flight search request
        if (searchAbortRef.current) searchAbortRef.current.abort();
        searchAbortRef.current = new AbortController();
        const res = await fetch(`/api/pokemon-list?ids=${ids.join(',')}`, { signal: searchAbortRef.current.signal });
        const data = await res.json();
        const list: PokemonListItem[] = data.pokemon ?? data;
        list.sort((a, b) => a.id - b.id);
        setSearchResults(list);
      } catch (e: any) {
        if (e?.name !== 'AbortError') setSearchResults([]);
      }
      setSearchLoading(false);
    }, 300);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, fullNameList, typeFilter, gen]);

  const loadMoreType = useCallback(async () => {
    if (typeLoadingMore || !typeIds) return;
    setTypeLoadingMore(true);
    try {
      const nextBatch = typeIds.slice(typeOffset, typeOffset + PAGE_SIZE);
      if (nextBatch.length === 0) { setTypeLoadingMore(false); return; }
      const res = await fetch(`/api/pokemon-list?ids=${nextBatch.join(',')}`);
      const data = await res.json();
      const list: PokemonListItem[] = data.pokemon ?? data;
      list.sort((a, b) => a.id - b.id);
      setTypeDisplayed((prev) => [...prev, ...list]);
      setTypeOffset((prev) => prev + nextBatch.length);
    } catch {}
    setTypeLoadingMore(false);
  }, [typeIds, typeOffset, typeLoadingMore]);

  const loadMore = useCallback(async () => {
    if (loadingMore) return;
    setLoadingMore(true);
    try {
      const res = await fetch(`/api/pokemon-list?limit=${PAGE_SIZE}&offset=${serverOffset}`);
      const data = await res.json();
      const list = data.pokemon ?? data;
      setPokemon((prev) => {
        const ids = new Set(prev.map((p) => p.id));
        return [...prev, ...list.filter((p: PokemonListItem) => !ids.has(p.id))];
      });
      const newOffset = serverOffset + list.length;
      setServerOffset(newOffset);
      setHasMore(newOffset < (data.total ?? total));
    } catch {}
    setLoadingMore(false);
  }, [serverOffset, total, loadingMore]);



  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pokeFavorites');
      if (saved) setFavorites(new Set(JSON.parse(saved)));
    } catch {}
  }, []);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try { localStorage.setItem('pokeFavorites', JSON.stringify([...next])); } catch {}
      return next;
    });
  }, []);

  // In type-filter mode, use typeDisplayed; gen mode uses genDisplayed; global search uses searchResults; otherwise filter from loaded pokemon
  const isTypeMode = !!typeFilter && !search;
  const isGenMode = gen > 0 && !typeFilter && !search;
  const isGlobalSearch = !!search && searchResults !== null;

  function filterBySearch(list: PokemonListItem[]) {
    if (!search) return list;
    const q = search.toLowerCase();
    return list.filter((p) => {
      const nameMatch = p.name.replace(/-/g, ' ').toLowerCase().includes(q);
      const numMatch = String(p.id).includes(q);
      const typMatch = p.types.some((t) => t.toLowerCase().includes(q));
      return nameMatch || numMatch || typMatch;
    });
  }

  const applyBst = (list: PokemonListItem[]) => {
    if (!bstActive) return list;
    return list.filter(p => p.baseStatTotal >= bstMin && p.baseStatTotal <= bstMax);
  };

  const filtered = applyBst(
    isGlobalSearch
      ? searchResults!
      : isTypeMode
      ? filterBySearch(typeDisplayed)
      : isGenMode
      ? filterBySearch(genDisplayed)
      : filterBySearch(pokemon)
  );

  const genTotalCount = isGenMode ? (() => { const [min, max] = GEN_RANGES[gen]; return max - min + 1; })() : 0;

  const showLoadMore = isTypeMode
    ? !typeLoadingMore && typeIds !== null && typeOffset < typeIds.length && !search
    : isGenMode
    ? !genLoadingMore && genOffset < genTotalCount && !search
    : hasMore && !search && gen === 0 && !isGlobalSearch;

  const totalTypeCount = typeIds?.length ?? 0;

  return (
    <>
      {/* ── Red top bar ── */}
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} />
            <div className={styles.dotYellow} />
            <div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <svg className={styles.pokeballSvg} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="16" cy="16" r="15" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <path d="M1 16h30" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <path d="M1 16a15 15 0 0 1 30 0" fill="rgba(200,0,0,0.6)" />
            <path d="M31 16a15 15 0 0 1-30 0" fill="rgba(255,255,255,0.1)" />
            <circle cx="16" cy="16" r="5" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
            <circle cx="16" cy="16" r="2.5" fill="white" opacity="0.8" />
          </svg>
          <span className={styles.topBarTitle}>PokéDex</span>
        </div>
        <button className={styles.toolsBtn} onClick={() => router.push('/tools/damage')}>Tools</button>
      </div>

      {/* ── Blue accent line ── */}
      <div className={styles.accentLine} />

      {/* ── Dark content area ── */}
      <div className={styles.content}>
        <div className={styles.innerWrap}>
          {/* Search */}
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="6" stroke="#7a8aa0" strokeWidth="1.5" />
              <path d="M12 12l4 4" stroke="#7a8aa0" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search by name, number, or type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Random button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <button
              onClick={() => router.push(`/pokemon/${Math.floor(Math.random() * 1025) + 1}`)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(79,195,247,0.1)', border: '1px solid rgba(79,195,247,0.3)',
                borderRadius: 8, color: '#4fc3f7', cursor: 'pointer',
                padding: '10px 24px', fontSize: 14, fontWeight: 700,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(79,195,247,0.2)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(79,195,247,0.1)')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="3"/>
                <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"/>
                <circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none"/>
                <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
                <circle cx="8" cy="16" r="1.5" fill="currentColor" stroke="none"/>
                <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none"/>
              </svg>
              Random Pokémon
            </button>
          </div>

          {/* Quick buttons */}
          <div className={styles.quickBtns}>
            <button className={`${styles.quickBtn} ${styles.btnAbilities}`} onClick={() => router.push('/abilities')}>Abilities</button>
            <Link href="/moves" className={`${styles.quickBtn} ${styles.btnMoves}`}>Moves</Link>
            <Link href="/items" className={`${styles.quickBtn} ${styles.btnItems}`}>Items</Link>
            <button className={`${styles.quickBtn} ${styles.btnFavorites}`} onClick={() => router.push('/favorites')}>Favorites</button>
          </div>

          {/* Filter toggle buttons */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
            {/* Generation toggle */}
            <button
              onClick={() => setGenOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: '#1a1f3a',
                border: `1px solid ${gen !== 0 ? '#4fc3f7' : 'rgba(255,255,255,0.15)'}`,
                borderRadius: 8,
                padding: '8px 16px',
                color: gen !== 0 ? '#4fc3f7' : '#e8edf5',
                fontSize: 14, fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {gen !== 0 && (
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#4fc3f7', flexShrink: 0,
                }} />
              )}
              Generation ▾
            </button>

            {/* Type toggle */}
            <button
              onClick={() => setTypeOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: '#1a1f3a',
                border: `1px solid ${typeFilter ? '#4fc3f7' : 'rgba(255,255,255,0.15)'}`,
                borderRadius: 8,
                padding: '8px 16px',
                color: typeFilter ? '#4fc3f7' : '#e8edf5',
                fontSize: 14, fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {typeFilter && (
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: TYPE_COLORS[typeFilter] ?? '#4fc3f7', flexShrink: 0,
                }} />
              )}
              Type ▾
            </button>
          </div>

          {/* Gen pill buttons — collapsible */}
          <div style={{
            overflow: 'hidden',
            maxHeight: genOpen ? '200px' : '0px',
            transition: 'max-height 0.25s ease',
            marginBottom: genOpen ? 8 : 0,
          }}>
            <div className={styles.genPills} style={{ paddingTop: 4 }}>
              <button
                className={`${styles.genPill} ${gen === 0 ? styles.genPillActive : ''}`}
                onClick={() => setGen(0)}
                aria-pressed={gen === 0}
              >
                All
              </button>
              {GENERATIONS.map((g, i) => (
                <button
                  key={i + 1}
                  className={`${styles.genPill} ${gen === i + 1 ? styles.genPillActive : ''}`}
                  onClick={() => setGen(i + 1)}
                  aria-pressed={gen === i + 1}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Type filter pills — collapsible */}
          <div style={{
            overflow: 'hidden',
            maxHeight: typeOpen ? '200px' : '0px',
            transition: 'max-height 0.25s ease',
            marginBottom: typeOpen ? 8 : 0,
          }}>
            <div className={styles.typePills} style={{ paddingTop: 4 }}>
              <button
                className={`${styles.typeFilterPill} ${typeFilter === '' ? styles.typeFilterPillActive : ''}`}
                style={typeFilter === '' ? { background: '#4fc3f7', borderColor: '#4fc3f7', color: '#05071a', fontWeight: 700 } : {}}
                onClick={() => setTypeFilter('')}
                aria-pressed={typeFilter === ''}
              >
                All Types
              </button>
              {ALL_TYPES.map((t) => (
                <button
                  key={t}
                  className={`${styles.typeFilterPill} ${typeFilter === t ? styles.typeFilterPillActive : ''}`}
                  style={
                    typeFilter === t
                      ? { background: TYPE_COLORS[t], borderColor: TYPE_COLORS[t], color: '#05071a', fontWeight: 700 }
                      : { borderColor: TYPE_COLORS[t] + '66', color: TYPE_COLORS[t] }
                  }
                  onClick={() => setTypeFilter(t === typeFilter ? '' : t)}
                  aria-pressed={typeFilter === t}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* BST Filter */}
          <div style={{ marginBottom: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '12px 16px', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#4a5a6a', textTransform: 'uppercase' }}>
                BST Filter {bstActive ? `(${bstMin}–${bstMax})` : '(off)'}
              </span>
              <button
                onClick={() => setBstActive(a => !a)}
                style={{ fontSize: 11, padding: '3px 10px', background: bstActive ? 'rgba(79,195,247,0.2)' : 'rgba(255,255,255,0.06)', border: `1px solid ${bstActive ? '#4fc3f7' : 'rgba(255,255,255,0.1)'}`, borderRadius: 6, color: bstActive ? '#4fc3f7' : '#6a7a8a', cursor: 'pointer', fontWeight: 600 }}
              >{bstActive ? 'On' : 'Off'}</button>
            </div>
            {bstActive && (
              <>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  {[
                    { label: 'Under 300', min: 0, max: 299 },
                    { label: '300–400', min: 300, max: 400 },
                    { label: '400–500', min: 400, max: 500 },
                    { label: '500+', min: 500, max: 780 },
                    { label: 'Legendary (580+) *', min: 580, max: 780 },
                  ].map(p => (
                    <button
                      key={p.label}
                      onClick={() => { setBstMin(p.min); setBstMax(p.max); }}
                      style={{ fontSize: 11, padding: '3px 10px', background: bstMin === p.min && bstMax === p.max ? 'rgba(79,195,247,0.2)' : 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, color: bstMin === p.min && bstMax === p.max ? '#4fc3f7' : '#6a7a8a', cursor: 'pointer', fontWeight: 600, whiteSpace: 'nowrap' }}
                    >{p.label}</button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: '#4a5a6a', width: 30, textAlign: 'right' }}>{bstMin}</span>
                  <input type="range" min={0} max={780} step={10} value={bstMin} onChange={e => setBstMin(Math.min(Number(e.target.value), bstMax - 10))} style={{ flex: 1, accentColor: '#4fc3f7' }} />
                  <input type="range" min={0} max={780} step={10} value={bstMax} onChange={e => setBstMax(Math.max(Number(e.target.value), bstMin + 10))} style={{ flex: 1, accentColor: '#4fc3f7' }} />
                  <span style={{ fontSize: 11, color: '#4a5a6a', width: 30 }}>{bstMax}</span>
                </div>
              </>
            )}
          </div>

          {/* Count */}
          {!loading && !typeLoading && !genLoading && !searchLoading && (
            <div className={styles.countLabel}>
              {isGlobalSearch
                ? `${filtered.length} results from all ${fullNameList.length} Pokémon`
                : isTypeMode
                  ? `${filtered.length} of ${totalTypeCount} ${typeFilter.charAt(0).toUpperCase() + typeFilter.slice(1)} Pokémon${gen > 0 ? ` in Gen ${gen}` : ''}`
                  : isGenMode
                    ? `${filtered.length} of ${genTotalCount} Gen ${gen} Pokémon loaded`
                    : search
                      ? `${filtered.length} of ${total} Pokémon`
                      : `${filtered.length} of ${total} Pokémon loaded`
              }
            </div>
          )}

          {/* Error state */}
          {loadError && !loading && (
            <div style={{ background: '#1a0a0a', border: '1px solid #ef4444', borderRadius: 12, padding: '32px 24px', textAlign: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>⚠️</div>
              <p style={{ color: '#ef4444', fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Failed to load Pokémon data</p>
              <p style={{ color: '#6a7a8a', fontSize: 13, marginBottom: 16 }}>Check your connection and try again.</p>
              <button
                onClick={() => {
                  setLoading(true); setLoadError(false);
                  fetch(`/api/pokemon-list?limit=${PAGE_SIZE}&offset=0`)
                    .then(r => r.json()).then(data => {
                      const list = data.pokemon ?? data;
                      setPokemon(list); setTotal(data.total ?? 1025);
                      setServerOffset(list.length); setHasMore(list.length < (data.total ?? 1025));
                      setLoading(false);
                    }).catch(() => { setLoading(false); setLoadError(true); });
                }}
                style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 8, color: '#ef4444', cursor: 'pointer', padding: '8px 20px', fontWeight: 700 }}
              >Retry</button>
            </div>
          )}

          {/* Grid */}
          {loading || typeLoading || genLoading || searchLoading ? (
            <div className={styles.skeletonGrid}>
              {Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <div key={i} className={styles.skeletonCard} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyBall} />
              <div className={styles.emptyText}>No Pokémon found</div>
              <div className={styles.emptySubText}>Try adjusting your search or filters</div>
            </div>
          ) : (
            <>
              <div className={styles.cardGrid}>
                {filtered.map((p, i) => (
                  <PokemonCard
                    key={p.id}
                    p={p}
                    index={i}
                    onNavigate={(id) => {
                    sessionStorage.setItem('pokedex-scroll', String(window.scrollY));
                    router.push(`/pokemon/${id}`);
                  }}
                    favorites={favorites}
                    onToggleFav={toggleFavorite}
                  />
                ))}
              </div>

              {showLoadMore && (
                <div className={styles.loadMoreWrap}>
                  <button
                    className={styles.loadMoreBtn}
                    onClick={isTypeMode ? loadMoreType : isGenMode ? loadMoreGen : loadMore}
                    disabled={isTypeMode ? typeLoadingMore : isGenMode ? genLoadingMore : loadingMore}
                  >
                    {(isTypeMode ? typeLoadingMore : isGenMode ? genLoadingMore : loadingMore) && (
                      <span className={styles.loadMoreSpinner} />
                    )}
                    {(isTypeMode ? typeLoadingMore : isGenMode ? genLoadingMore : loadingMore)
                      ? 'Loading...'
                      : isTypeMode
                        ? `Load more (${totalTypeCount - typeOffset} remaining)`
                        : isGenMode
                          ? `Load more (${genTotalCount - genOffset} remaining)`
                          : `Load more (${total - serverOffset} remaining)`
                    }
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
