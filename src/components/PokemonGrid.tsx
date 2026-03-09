'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PokemonCard from './PokemonCard';
import { GENERATIONS, ALL_TYPES, TYPE_COLORS, PokemonListItem } from '@/lib/types';
import styles from './PokemonGrid.module.css';

const PAGE_SIZE = 40;

const SparkleIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const SwordsIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/>
    <line x1="13" y1="19" x2="19" y2="13"/>
    <line x1="16" y1="22" x2="22" y2="16"/>
    <line x1="3" y1="21" x2="15" y2="9"/>
  </svg>
);

export default function PokemonGrid() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // For "All" tab: server-paginated. For gen tabs: fetch all at once.
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [serverOffset, setServerOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(1025);
  const [hasServerMore, setHasServerMore] = useState(false);

  const [search, setSearch] = useState('');
  const [activeGen, setActiveGen] = useState(0);
  const [activeType, setActiveType] = useState('');
  const [shiny, setShiny] = useState(false);
  const [showFavs, setShowFavs] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [clientPage, setClientPage] = useState(1);
  const [compareList, setCompareList] = useState<number[]>([]);
  const [compareMode, setCompareMode] = useState(false);

  const fetchingRef = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pokedex-favorites');
      if (saved) setFavorites(new Set(JSON.parse(saved)));
    } catch {}
    const sp = searchParams;
    if (sp.get('favs')) setShowFavs(true);
  }, [searchParams]);

  // Main data fetch — triggers on gen change
  useEffect(() => {
    let cancelled = false;
    fetchingRef.current = false;

    const gen = GENERATIONS[activeGen - 1];

    if (activeGen === 0) {
      // All tab: server-paginated, fetch first 40
      setLoading(true);
      setAllPokemon([]);
      setServerOffset(0);
      setClientPage(1);

      fetch(`/api/pokemon-list?limit=${PAGE_SIZE}&offset=0`)
        .then((r) => r.json())
        .then((data) => {
          if (!cancelled) {
            const pokemon = data.pokemon ?? data;
            const total = data.total ?? 1025;
            setAllPokemon(pokemon);
            setTotalCount(total);
            setServerOffset(pokemon.length);
            setHasServerMore(pokemon.length < total);
            setLoading(false);
          }
        })
        .catch(() => {
          if (!cancelled) setLoading(false);
        });
    } else {
      // Specific gen: fetch all at once (small enough)
      const start = gen.start;
      const end = gen.end;
      const limit = end - start + 1;
      const offset = start - 1;

      setLoading(true);
      setAllPokemon([]);
      setClientPage(1);
      setHasServerMore(false);

      fetch(`/api/pokemon-list?limit=${limit}&offset=${offset}`)
        .then((r) => r.json())
        .then((data) => {
          if (!cancelled) {
            const pokemon = data.pokemon ?? data;
            const total = data.total ?? pokemon.length;
            setAllPokemon(pokemon);
            setTotalCount(total);
            setLoading(false);
          }
        })
        .catch(() => {
          if (!cancelled) setLoading(false);
        });
    }

    return () => { cancelled = true; };
  }, [activeGen]);

  const loadMoreServer = useCallback(async () => {
    if (loadingMore || fetchingRef.current) return;
    fetchingRef.current = true;
    setLoadingMore(true);
    try {
      const res = await fetch(`/api/pokemon-list?limit=${PAGE_SIZE}&offset=${serverOffset}`);
      const data = await res.json();
      const pokemon = data.pokemon ?? data;
      setAllPokemon((prev) => {
        const ids = new Set(prev.map((p) => p.id));
        const newOnes = pokemon.filter((p: PokemonListItem) => !ids.has(p.id));
        return [...prev, ...newOnes];
      });
      const newOffset = serverOffset + pokemon.length;
      setServerOffset(newOffset);
      setHasServerMore(newOffset < (data.total ?? totalCount));
    } catch {}
    setLoadingMore(false);
    fetchingRef.current = false;
  }, [serverOffset, totalCount, loadingMore]);

  const toggleFav = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem('pokedex-favorites', JSON.stringify([...next]));
      return next;
    });
  }, []);

  const toggleCompare = useCallback((id: number) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }, []);

  const goCompare = () => {
    if (compareList.length === 2) {
      const names = compareList.map((id) => {
        const p = allPokemon.find((x) => x.id === id);
        return p?.name ?? String(id);
      });
      router.push(`/compare?a=${names[0]}&b=${names[1]}`);
    }
  };

  const filtered = useMemo(() => {
    let list = allPokemon;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.includes(q) || String(p.id).includes(q));
    }
    if (activeType) {
      list = list.filter((p) => p.types.includes(activeType));
    }
    if (showFavs) {
      list = list.filter((p) => favorites.has(p.id));
    }
    return list;
  }, [allPokemon, search, activeType, showFavs, favorites]);

  // Client-side pagination (only when filters are active or gen tab selected)
  const useClientPagination = !!(search || activeType || showFavs) || activeGen > 0;
  const paginated = useClientPagination ? filtered.slice(0, clientPage * PAGE_SIZE) : filtered;
  const hasClientMore = useClientPagination && paginated.length < filtered.length;

  const handleLoadMore = () => {
    if (useClientPagination) {
      setClientPage((p) => p + 1);
    } else {
      loadMoreServer();
    }
  };

  const showLoadMore = hasClientMore || (!useClientPagination && hasServerMore && !search && !activeType && !showFavs);

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <input
            type="search"
            placeholder="Search by name or number..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setClientPage(1); }}
            className={styles.searchInput}
          />
          <button
            className={`${styles.toggleBtn} ${shiny ? styles.shinyActive : ''}`}
            onClick={() => setShiny((s) => !s)}
          >
            <SparkleIcon />
            {shiny ? 'Shiny ON' : 'Shiny'}
          </button>
          <button
            className={`${styles.toggleBtn} ${showFavs ? styles.favActive : ''}`}
            onClick={() => setShowFavs((s) => !s)}
          >
            <HeartIcon />
            Favorites {favorites.size > 0 ? `(${favorites.size})` : ''}
          </button>
          <button
            className={`${styles.toggleBtn} ${compareMode ? styles.compareActive : ''}`}
            onClick={() => setCompareMode((c) => !c)}
          >
            <SwordsIcon />
            Compare
          </button>
        </div>

        {compareMode && (
          <div className={styles.compareBar}>
            <span className={styles.compareInfo}>
              {compareList.length === 0 && 'Select 2 Pokémon to compare'}
              {compareList.length === 1 && 'Select 1 more'}
              {compareList.length === 2 && (
                <>
                  {allPokemon.find((p) => p.id === compareList[0])?.name?.replace(/-/g, ' ')} vs{' '}
                  {allPokemon.find((p) => p.id === compareList[1])?.name?.replace(/-/g, ' ')}
                </>
              )}
            </span>
            {compareList.length === 2 && (
              <button className={styles.goCompareBtn} onClick={goCompare}>
                Compare →
              </button>
            )}
            {compareList.length > 0 && (
              <button className={styles.clearCompare} onClick={() => setCompareList([])}>
                Clear
              </button>
            )}
          </div>
        )}

        <div className={styles.genTabs}>
          <button
            className={`${styles.genTab} ${activeGen === 0 ? styles.active : ''}`}
            onClick={() => setActiveGen(0)}
          >
            All
          </button>
          {GENERATIONS.map((g, i) => (
            <button
              key={g.label}
              className={`${styles.genTab} ${activeGen === i + 1 ? styles.active : ''}`}
              onClick={() => setActiveGen(i + 1)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className={styles.typeFilters}>
          {ALL_TYPES.map((type) => (
            <button
              key={type}
              className={`${styles.typePill} ${activeType === type ? styles.active : ''}`}
              style={{
                background: TYPE_COLORS[type],
                '--typeColor': TYPE_COLORS[type],
              } as React.CSSProperties}
              onClick={() => { setActiveType((t) => (t === type ? '' : type)); setClientPage(1); }}
            >
              {type}
            </button>
          ))}
        </div>

        <div className={styles.statsRow}>
          {activeGen === 0 && !search && !activeType && !showFavs ? (
            <span>
              Showing {allPokemon.length} of {totalCount.toLocaleString()} Pokémon
            </span>
          ) : (
            <span>{filtered.length} Pokémon{search || activeType || showFavs ? ' — filtered' : ''}</span>
          )}
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className={styles.skeletonCard} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>
          <h3>No Pokémon found</h3>
          <p>Try adjusting your filters or search term</p>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {paginated.map((pokemon, i) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                shiny={shiny}
                isFav={favorites.has(pokemon.id)}
                onFav={toggleFav}
                index={i}
                compareMode={compareMode}
                isInCompare={compareList.includes(pokemon.id)}
                onCompare={compareMode ? toggleCompare : undefined}
              />
            ))}
          </div>
          {showLoadMore && (
            <div className={styles.loadMore}>
              <button
                className={styles.loadMoreBtn}
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? 'Loading...' : `Load more Pokémon`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
