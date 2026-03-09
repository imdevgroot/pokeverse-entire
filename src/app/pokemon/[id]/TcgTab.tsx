'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Image from 'next/image';

interface TcgSet {
  id: string;
  name: string;
  series: string;
  releaseDate: string;
  images: { symbol: string; logo: string };
}

interface TcgAttack {
  name: string;
  cost: string[];
  damage: string;
  text: string;
}

interface TcgWeakness {
  type: string;
  value: string;
}

interface TcgCard {
  id: string;
  name: string;
  supertype: string;
  subtypes?: string[];
  hp?: string;
  types?: string[];
  rarity?: string;
  artist?: string;
  set: TcgSet;
  images: { small: string; large: string };
  attacks?: TcgAttack[];
  weaknesses?: TcgWeakness[];
  resistances?: TcgWeakness[];
  retreatCost?: string[];
}

const ENERGY_COLORS: Record<string, string> = {
  Colorless: '#a8a878',
  Fire: '#f08030',
  Water: '#6890f0',
  Grass: '#78c850',
  Lightning: '#f8d030',
  Psychic: '#f85888',
  Fighting: '#c03028',
  Darkness: '#705848',
  Metal: '#b8b8d0',
  Dragon: '#7038f8',
  Fairy: '#ee99ac',
};

function EnergyIcon({ type }: { type: string }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: 16,
        height: 16,
        borderRadius: '50%',
        background: ENERGY_COLORS[type] ?? '#888',
        border: '1px solid rgba(255,255,255,0.2)',
        verticalAlign: 'middle',
        marginRight: 2,
      }}
      title={type}
    />
  );
}

function SkeletonCardTcg() {
  return (
    <div style={{
      borderRadius: 12,
      background: 'rgba(255,255,255,0.04)',
      overflow: 'hidden',
      paddingBottom: 8,
    }}>
      <div style={{ aspectRatio: '2.5/3.5', background: 'rgba(255,255,255,0.06)', borderRadius: 10 }} />
      <div style={{ padding: '8px 6px 0', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ height: 10, borderRadius: 4, background: 'rgba(255,255,255,0.06)', width: '70%' }} />
        <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.04)', width: '50%' }} />
      </div>
    </div>
  );
}

function RarityBadge({ rarity }: { rarity: string }) {
  const colors: Record<string, string> = {
    Common: '#888',
    Uncommon: '#56ab2f',
    Rare: '#4fc3f7',
    'Rare Holo': '#9b59b6',
    'Rare Ultra': '#f39c12',
    'Rare Secret': '#e74c3c',
  };
  const color = colors[rarity] ?? '#888';
  return (
    <span style={{
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.05em',
      color,
      background: `${color}22`,
      border: `1px solid ${color}44`,
      borderRadius: 4,
      padding: '1px 5px',
      textTransform: 'uppercase',
    }}>
      {rarity}
    </span>
  );
}

function CardModal({ card, onClose }: { card: TcgCard; onClose: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16,
        backdropFilter: 'blur(4px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0f1421',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 16,
          display: 'flex',
          gap: 24,
          padding: 24,
          maxWidth: 800,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          flexWrap: 'wrap',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 12, right: 12,
            background: 'rgba(255,255,255,0.08)',
            border: 'none', borderRadius: 6,
            color: '#9aaabf', cursor: 'pointer',
            width: 28, height: 28, fontSize: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >×</button>

        {/* Card image */}
        <div style={{ flexShrink: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.images.large}
            alt={card.name}
            style={{ width: 240, height: 'auto', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.6)' }}
          />
        </div>

        {/* Details */}
        <div style={{ flex: 1, minWidth: 200, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: '#e8edf5', margin: 0 }}>
              {card.name} {card.hp && <span style={{ color: '#ef4444', fontSize: 16 }}>HP {card.hp}</span>}
            </h3>
            <div style={{ color: '#7a8a9a', fontSize: 13, marginTop: 4 }}>
              {card.supertype}{card.subtypes?.length ? ` · ${card.subtypes.join(', ')}` : ''}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {card.types?.map((t) => (
              <span key={t} style={{
                background: ENERGY_COLORS[t] ? `${ENERGY_COLORS[t]}33` : 'rgba(255,255,255,0.08)',
                color: ENERGY_COLORS[t] ?? '#e8edf5',
                border: `1px solid ${ENERGY_COLORS[t] ?? '#888'}55`,
                borderRadius: 6, padding: '2px 8px', fontSize: 12, fontWeight: 600,
              }}>{t}</span>
            ))}
            {card.rarity && <RarityBadge rarity={card.rarity} />}
          </div>

          {/* Set info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {card.set.images?.symbol && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={card.set.images.symbol} alt={card.set.name} style={{ height: 20, opacity: 0.8 }} />
            )}
            <div>
              <div style={{ color: '#e8edf5', fontSize: 13, fontWeight: 600 }}>{card.set.name}</div>
              <div style={{ color: '#5a6a7a', fontSize: 11 }}>{card.set.series} · {card.set.releaseDate}</div>
            </div>
          </div>

          {card.artist && (
            <div style={{ color: '#5a6a7a', fontSize: 12 }}>🎨 Artist: <span style={{ color: '#9aaabf' }}>{card.artist}</span></div>
          )}

          {/* Attacks */}
          {card.attacks && card.attacks.length > 0 && (
            <div>
              <div style={{ color: '#4fc3f7', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8, textTransform: 'uppercase' }}>Attacks</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {card.attacks.map((atk, i) => (
                  <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '8px 10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <div style={{ display: 'flex' }}>
                        {atk.cost.map((c, ci) => <EnergyIcon key={ci} type={c} />)}
                      </div>
                      <span style={{ color: '#e8edf5', fontWeight: 700, fontSize: 13 }}>{atk.name}</span>
                      {atk.damage && <span style={{ color: '#ef4444', fontWeight: 700, fontSize: 13, marginLeft: 'auto' }}>{atk.damage}</span>}
                    </div>
                    {atk.text && <p style={{ color: '#7a8a9a', fontSize: 12, margin: 0 }}>{atk.text}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Weaknesses / Resistances */}
          {(card.weaknesses?.length || card.resistances?.length) ? (
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {card.weaknesses?.length ? (
                <div>
                  <div style={{ color: '#ef4444', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>WEAKNESS</div>
                  {card.weaknesses.map((w, i) => (
                    <span key={i} style={{ color: '#e8edf5', fontSize: 13 }}>{w.type} {w.value}</span>
                  ))}
                </div>
              ) : null}
              {card.resistances?.length ? (
                <div>
                  <div style={{ color: '#60a5fa', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>RESISTANCE</div>
                  {card.resistances.map((r, i) => (
                    <span key={i} style={{ color: '#e8edf5', fontSize: 13 }}>{r.type} {r.value}</span>
                  ))}
                </div>
              ) : null}
              {card.retreatCost?.length ? (
                <div>
                  <div style={{ color: '#7a8a9a', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>RETREAT</div>
                  <div style={{ display: 'flex' }}>
                    {card.retreatCost.map((c, i) => <EnergyIcon key={i} type={c} />)}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// Module-level in-memory caches
const tcgCache = new Map<string, TcgCard[]>();

interface TcgSetInfo {
  name: string; symbol?: string; logo?: string;
  sortScore: number; // array index from /v2/en/sets — lower = older
}
let setsMapCache: Record<string, TcgSetInfo> | null = null;

async function getTcgSetsMap(): Promise<Record<string, TcgSetInfo>> {
  if (setsMapCache) return setsMapCache;
  try {
    // Single call — TCGdex returns sets oldest→newest
    const r = await fetch('https://api.tcgdex.net/v2/en/sets');
    if (!r.ok) throw new Error('sets fetch failed');
    const sets: { id: string; name: string; logo?: string; symbol?: string }[] = await r.json();
    const map: Record<string, TcgSetInfo> = {};
    sets.forEach((s, i) => {
      map[s.id] = { name: s.name, logo: s.logo, symbol: s.symbol, sortScore: i };
    });
    setsMapCache = map;
    return map;
  } catch {
    return {};
  }
}

// Special name mappings for Pokémon with unusual TCG names
const SPECIAL_TCG_NAMES: Record<string, string> = {
  'ho-oh': 'Ho-Oh',
  'mr-mime': 'Mr. Mime',
  'mime-jr': 'Mime Jr.',
  'mr-rime': 'Mr. Rime',
  'farfetchd': "Farfetch'd",
  'sirfetchd': "Sirfetch'd",
  'nidoran-f': 'Nidoran♀',
  'nidoran-m': 'Nidoran♂',
  'flabebe': 'Flabébé',
  'type-null': 'Type: Null',
  'jangmo-o': 'Jangmo-o',
  'hakamo-o': 'Hakamo-o',
  'kommo-o': 'Kommo-o',
  'porygon-z': 'Porygon-Z',
};

// Form suffixes to strip (take only the base Pokémon name)
const FORM_SUFFIXES = [
  'mega', 'mega-x', 'mega-y', 'gmax', 'alola', 'alolan', 'galar', 'galarian',
  'hisui', 'hisuian', 'paldea', 'paldean', 'primal', 'origin', 'sky', 'land',
  'therian', 'incarnate', 'resolute', 'ordinary', 'black', 'white', 'aria',
  'pirouette', 'unbound', 'complete', 'dusk', 'midnight', 'midday', '10',
  '50', 'school', 'rapid-strike', 'single-strike', 'shadow-rider', 'ice-rider',
  'hero', 'crowned',
];

function cleanTcgName(rawName: string): string {
  const lower = rawName.toLowerCase();

  // Check special cases first
  if (SPECIAL_TCG_NAMES[lower]) return SPECIAL_TCG_NAMES[lower];

  // Split by dash to detect forms
  const parts = rawName.split('-');
  if (parts.length > 1) {
    // Check if everything after the first part is a form suffix
    const potentialSuffix = parts.slice(1).join('-').toLowerCase();
    if (FORM_SUFFIXES.includes(potentialSuffix) || FORM_SUFFIXES.some(s => potentialSuffix.startsWith(s))) {
      const baseName = parts[0];
      // Check if the base name is a special case
      if (SPECIAL_TCG_NAMES[baseName.toLowerCase()]) return SPECIAL_TCG_NAMES[baseName.toLowerCase()];
      return baseName.charAt(0).toUpperCase() + baseName.slice(1);
    }
    // Check if removing the last part gives a special case (e.g. nidoran-f)
    if (SPECIAL_TCG_NAMES[lower]) return SPECIAL_TCG_NAMES[lower];
  }

  // Default: capitalize first letter only
  return rawName.charAt(0).toUpperCase() + rawName.slice(1);
}

async function fetchTcgCards(name: string): Promise<TcgCard[]> {
  const cleanName = cleanTcgName(name);
  const cacheKey = cleanName.toLowerCase();

  // Check in-memory cache first
  if (tcgCache.has(cacheKey)) return tcgCache.get(cacheKey)!;

  // Check sessionStorage cache (v2 = includes _sortScore)
  try {
    const stored = sessionStorage.getItem(`tcg_v2_${cacheKey}`);
    if (stored) {
      const parsed = JSON.parse(stored) as TcgCard[];
      tcgCache.set(cacheKey, parsed);
      return parsed;
    }
  } catch {}

  // Fetch sets map once and cache in module scope for set name resolution
  const setsMap = await getTcgSetsMap();

  const tryFetch = async (q: string): Promise<{ cards: TcgCard[] }> => {
    const url = `https://api.tcgdex.net/v2/en/cards?name=${encodeURIComponent(q)}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`API error: ${r.status}`);
    const raw: { id: string; localId: string; name: string; image?: string; rarity?: string }[] = await r.json();
    const cards: TcgCard[] = (raw ?? []).map(c => {
      // Always use first segment of ID as setId (most reliable)
      const setId = c.id.split('-')[0];
      const setInfo = setsMap[setId];
      return {
        id: c.id,
        name: c.name,
        supertype: 'Pokémon',
        rarity: c.rarity,
        set: {
          id: setId,
          name: setInfo?.name ?? setId,
          series: '',
          releaseDate: '',
          images: {
            symbol: setInfo?.symbol ?? '',
            logo: setInfo?.logo ? `${setInfo.logo}.webp` : '',
          },
          _sortScore: setInfo?.sortScore ?? 0,
        } as TcgCard['set'] & { _sortScore: number },
        images: {
          small: c.image ? `${c.image}/low.webp` : '',
          large: c.image ? `${c.image}/high.webp` : '',
        },
      };
    });
    return { cards };
  };

  // First attempt: cleaned name
  const first = await tryFetch(cleanName);
  const cards = first.cards.length > 0 ? first.cards : await (async () => {
    const firstName = cleanName.split(' ')[0];
    if (firstName !== cleanName) {
      const second = await tryFetch(firstName);
      return second.cards;
    }
    return [];
  })();

  // Store in both caches (keyed by cleaned name)
  tcgCache.set(cacheKey, cards);
  try { sessionStorage.setItem(`tcg_v2_${cacheKey}`, JSON.stringify(cards)); } catch {}

  return cards;
}

export default function TcgTab({ pokemonName }: { pokemonName: string }) {
  const PAGE_SIZE = 12;
  const [cards, setCards] = useState<TcgCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<TcgCard | null>(null);
  const [filterText, setFilterText] = useState('');
  const [manualSearch, setManualSearch] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);

  const load = useCallback((overrideName?: string) => {
    setLoading(true);
    setError(null);
    fetchTcgCards(overrideName ?? pokemonName)
      .then((data) => {
        setCards(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message ?? 'Unknown error');
        setLoading(false);
      });
  }, [pokemonName]);

  useEffect(() => { load(); }, [load]);

  const uniqueSets = useMemo(() => {
    const seen = new Set<string>();
    for (const c of cards) seen.add(c.set.name);
    return seen.size;
  }, [cards]);

  const filtered = useMemo(() => {
    const withImages = cards.filter(c => c.images?.small || c.images?.large);
    const q = filterText.toLowerCase();
    const searched = !q ? withImages : withImages.filter(c =>
      c.set.name.toLowerCase().includes(q) ||
      (c.rarity ?? '').toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q)
    );
    type ScoredSet = TcgCard['set'] & { _sortScore?: number };
    return [...searched].sort((a, b) => {
      const scoreA = (a.set as ScoredSet)._sortScore ?? 0;
      const scoreB = (b.set as ScoredSet)._sortScore ?? 0;
      return sort === 'newest' ? scoreB - scoreA : scoreA - scoreB;
    });
  }, [cards, filterText, sort]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  if (loading) {
    return (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12, marginTop: 16 }}>
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCardTcg key={i} />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: 48, color: '#7a8a9a' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>⚠️</div>
        <p>TCG data unavailable.</p>
        <p style={{ fontSize: 12, color: '#ef4444', background: 'rgba(239,68,68,0.08)', borderRadius: 6, padding: '6px 12px', marginTop: 8 }}>
          Error: {error}
        </p>
        <button
          onClick={() => load()}
          style={{
            marginTop: 16,
            padding: '8px 20px',
            background: 'rgba(79,195,247,0.15)',
            border: '1px solid rgba(79,195,247,0.4)',
            borderRadius: 8,
            color: '#4fc3f7',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          🔄 Retry
        </button>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: 48, color: '#7a8a9a' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>🃏</div>
        <p>No TCG cards found for <strong style={{ color: '#e8edf5' }}>{pokemonName.replace(/-/g, ' ')}</strong>.</p>
        <p style={{ fontSize: 12, marginTop: 8 }}>Try searching manually:</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
          <input
            type="text"
            value={manualSearch}
            onChange={e => setManualSearch(e.target.value)}
            placeholder="Enter Pokémon name..."
            onKeyDown={e => { if (e.key === 'Enter' && manualSearch.trim()) load(manualSearch.trim()); }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8, padding: '8px 12px',
              color: '#e8edf5', fontSize: 13, outline: 'none', width: 200,
            }}
          />
          <button
            onClick={() => manualSearch.trim() && load(manualSearch.trim())}
            style={{
              padding: '8px 16px',
              background: 'rgba(79,195,247,0.15)',
              border: '1px solid rgba(79,195,247,0.4)',
              borderRadius: 8, color: '#4fc3f7',
              cursor: 'pointer', fontSize: 13, fontWeight: 600,
            }}
          >Search</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {selectedCard && (
        <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div style={{ color: '#7a8a9a', fontSize: 13 }}>
          <span style={{ color: '#e8edf5', fontWeight: 700 }}>{cards.length}</span> cards found across{' '}
          <span style={{ color: '#e8edf5', fontWeight: 700 }}>{uniqueSets}</span> sets
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="search"
            placeholder="Filter by set or rarity…"
            value={filterText}
            onChange={(e) => { setFilterText(e.target.value); setPage(1); }}
            style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8, padding: '6px 12px', color: '#e8edf5',
              fontSize: 13, outline: 'none', width: 180,
            }}
          />
          <select
            value={sort}
            onChange={e => { setSort(e.target.value as 'newest' | 'oldest'); setPage(1); }}
            style={{
              background: '#0d1235', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8, padding: '6px 10px', color: '#e8edf5',
              fontSize: 12, outline: 'none', cursor: 'pointer',
            }}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      {/* Card grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 14 }}>
        {visible.map((card) => (
          <TcgCardThumb key={card.id} card={card} onClick={() => setSelectedCard(card)} />
        ))}
      </div>

      {/* Load more */}
      {hasMore && (
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <button onClick={() => setPage(p => p + 1)} style={{
            padding: '10px 32px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600,
            background: 'rgba(79,195,247,0.1)', border: '1px solid rgba(79,195,247,0.3)',
            color: '#4fc3f7', transition: 'all 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(79,195,247,0.2)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(79,195,247,0.1)'; }}
          >
            Load more · {filtered.length - visible.length} remaining
          </button>
        </div>
      )}
    </div>
  );
}

interface TcgCardFull {
  id: string; name: string; image?: string; rarity?: string;
  hp?: number; types?: string[]; illustrator?: string;
  attacks?: { name: string; damage?: string | number; cost?: string[]; effect?: string }[];
  weaknesses?: { type: string; value: string }[];
  resistances?: { type: string; value: string }[];
  retreat?: number;
}

function CardDetailModal({ card, onClose }: { card: TcgCard; onClose: () => void }) {
  const [full, setFull] = useState<TcgCardFull | null>(null);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    fetch(`https://api.tcgdex.net/v2/en/cards/${card.id}`)
      .then(r => r.json()).then(setFull).catch(() => {});
    return () => document.removeEventListener('keydown', h);
  }, [card.id, onClose]);

  const imgBase = card.images.large?.replace('/high.webp', '') || card.images.small?.replace('/low.webp', '');

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#0d1235', border: '1px solid rgba(79,195,247,0.2)',
        borderRadius: 16, padding: 24, maxWidth: 600, width: '100%',
        maxHeight: '90vh', overflowY: 'auto',
        display: 'flex', gap: 24, flexWrap: 'wrap', position: 'relative',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.08)',
          border: 'none', borderRadius: 6, color: '#9aaabf', fontSize: 18, cursor: 'pointer',
          width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>✕</button>

        {/* Card image */}
        <div style={{ flexShrink: 0 }}>
          {imgBase ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${imgBase}/high.webp`} alt={card.name}
              style={{ width: 220, borderRadius: 12, display: 'block' }}
              onError={e => { (e.target as HTMLImageElement).src = `${imgBase}.png`; }}
            />
          ) : (
            <div style={{ width: 220, height: 308, borderRadius: 12, background: '#091228', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>🃏</div>
          )}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 200 }}>
          <h3 style={{ color: '#e8edf5', margin: '0 0 4px', fontSize: 20, fontWeight: 700 }}>{card.name}</h3>
          <p style={{ color: '#5a6a7a', fontSize: 13, margin: '0 0 4px' }}>{card.set.name}</p>
          {full?.hp && <p style={{ color: '#ef4444', fontWeight: 700, fontSize: 14, margin: '0 0 8px' }}>HP {full.hp}</p>}
          {card.rarity && <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: 'rgba(79,195,247,0.1)', color: '#4fc3f7', border: '1px solid rgba(79,195,247,0.2)' }}>{card.rarity}</span>}

          {!full && <p style={{ color: '#5a6a7a', fontSize: 13, marginTop: 16 }}>Loading details…</p>}

          {full?.types && full.types.length > 0 && (
            <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
              {full.types.map(t => (
                <span key={t} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.06)', color: '#9aaabf' }}>{t}</span>
              ))}
            </div>
          )}

          {full?.attacks && full.attacks.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <p style={{ color: '#4fc3f7', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', margin: '0 0 8px' }}>ATTACKS</p>
              {full.attacks.map((a, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '8px 12px', marginBottom: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#e8edf5', fontWeight: 600, fontSize: 13 }}>{a.name}</span>
                    {a.damage && <span style={{ color: '#ef4444', fontWeight: 700, fontSize: 14 }}>{a.damage}</span>}
                  </div>
                  {a.effect && <p style={{ color: '#7a8a9a', fontSize: 12, margin: '4px 0 0', lineHeight: 1.5 }}>{a.effect}</p>}
                </div>
              ))}
            </div>
          )}

          {full?.weaknesses && full.weaknesses.length > 0 && (
            <p style={{ color: '#ef4444', fontSize: 12, margin: '12px 0 4px' }}>
              ⚡ Weakness: {full.weaknesses.map(w => `${w.type} ${w.value}`).join(', ')}
            </p>
          )}
          {full?.retreat !== undefined && (
            <p style={{ color: '#9aaabf', fontSize: 12, margin: '4px 0' }}>🌀 Retreat: {full.retreat}</p>
          )}
          {full?.illustrator && (
            <p style={{ color: '#5a6a7a', fontSize: 12, margin: '12px 0 0' }}>🎨 {full.illustrator}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function TcgCardThumb({ card, onClick }: { card: TcgCard; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: 'pointer',
        borderRadius: 10,
        overflow: 'visible',
        transition: 'transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
        boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.6)' : 'none',
        zIndex: hovered ? 10 : 1,
        position: 'relative',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.images.small || card.images.large}
        alt={card.name}
        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10 }}
        loading="lazy"
        onError={() => setHidden(true)}
      />
      <div style={{ padding: '6px 4px 2px', textAlign: 'center' }}>
        <div style={{ color: '#7a8a9a', fontSize: 10, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {card.set.name}
        </div>
        {card.rarity && <RarityBadge rarity={card.rarity} />}
      </div>
    </div>
  );
}
