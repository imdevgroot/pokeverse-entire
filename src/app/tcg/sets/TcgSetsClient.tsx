'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { TcgSetWithSeries } from './page';

// ─── Set Logo ────────────────────────────────────────────────────────────────
function SetLogo({ logo, name, size = 64 }: { logo?: string; name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const [triedPng, setTriedPng] = useState(false);

  if (!logo || failed) {
    return (
      <div style={{
        height: size, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.4, fontWeight: 800, color: 'rgba(255,255,255,0.15)',
        letterSpacing: '-0.02em',
      }}>
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={triedPng ? `${logo}.png` : `${logo}.webp`}
      alt={name}
      style={{ maxHeight: size, maxWidth: '100%', objectFit: 'contain', display: 'block' }}
      onError={() => { if (!triedPng) setTriedPng(true); else setFailed(true); }}
    />
  );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', borderRadius: 16,
      overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ height: 110, background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ padding: '14px 16px' }}>
        <div style={{ height: 14, background: 'rgba(255,255,255,0.06)', borderRadius: 4, width: '75%', marginBottom: 8 }} />
        <div style={{ height: 11, background: 'rgba(255,255,255,0.04)', borderRadius: 4, width: '50%' }} />
      </div>
    </div>
  );
}

// ─── Set Card ─────────────────────────────────────────────────────────────────
function SetCard({ set }: { set: TcgSetWithSeries }) {
  const [hovered, setHovered] = useState(false);
  const accent = getEraColor(set.seriesId);
  const accentBg = `${accent}14`; // ~8% opacity

  return (
    <Link href={`/tcg/sets/${set.id}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)',
          border: hovered ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
          transition: 'all 0.2s ease',
          transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
          boxShadow: hovered ? `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${accent}22` : 'none',
        }}
      >
        {/* Logo area */}
        <div style={{
          height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: hovered ? accentBg : 'rgba(255,255,255,0.02)',
          padding: '16px 20px', transition: 'background 0.2s',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* subtle radial glow on hover */}
          {hovered && <div style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(ellipse at center, ${accent}18 0%, transparent 70%)`,
            pointerEvents: 'none',
          }} />}
          <SetLogo logo={set.logo} name={set.name} size={68} />
        </div>

        {/* Info */}
        <div style={{ padding: '12px 16px 14px' }}>
          <p style={{
            color: '#dde6f0', fontSize: 13, fontWeight: 600, margin: '0 0 4px',
            lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{set.name}</p>
          <p style={{ color: '#4a5a6a', fontSize: 11, margin: '0 0 8px' }}>{set.seriesName}</p>

          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
            {(set.cardCount?.official || set.cardCount?.total)
              ? <span style={{ fontSize: 10, color: accent, fontWeight: 600 }}>
                  {set.cardCount.official || set.cardCount.total} cards
                </span>
              : null}
            {set.legal?.standard && <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 3, background: 'rgba(34,197,94,0.12)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.25)' }}>STD</span>}
            {set.legal?.expanded && <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 3, background: 'rgba(251,191,36,0.12)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.25)' }}>EXP</span>}
            {!set.hasImages && <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 3, background: 'rgba(100,100,100,0.15)', color: '#555', border: '1px solid rgba(100,100,100,0.2)' }}>No images</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Era Colors ──────────────────────────────────────────────────────────────
const ERA_COLORS: Record<string, string> = {
  // Series ID → accent color
  base:  '#e53935', // original red
  misc:  '#c62828', // darker red
  gym:   '#00897b', // teal
  neo:   '#43a047', // forest green
  lc:    '#8e24aa', // purple
  ecard: '#3949ab', // indigo
  ex:    '#f57c00', // orange
  pop:   '#5c6bc0', // slate blue
  tk:    '#e91e63', // pink
  dp:    '#1565c0', // steel blue
  pl:    '#6a1b9a', // deep purple
  hgss:  '#f9a825', // gold
  col:   '#00695c', // dark teal
  bw:    '#546e7a', // blue-grey
  mc:    '#ff8f00', // amber
  xy:    '#1976d2', // blue
  sm:    '#d84315', // deep orange
  swsh:  '#b71c1c', // dark crimson
  sv:    '#7b1fa2', // violet
  tcgp:  '#f5c518', // TCG Pocket gold
  me:    '#00838f', // teal-cyan
};

function getEraColor(seriesId: string): string {
  return ERA_COLORS[seriesId] ?? '#4fc3f7';
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function TcgSetsClient({ initialSets }: { initialSets: TcgSetWithSeries[] }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [tab, setTab] = useState<'tcg' | 'pocket'>('tcg');
  const [hideNoImages, setHideNoImages] = useState(false);

  const pocketSets = useMemo(() => initialSets.filter(s => s.seriesId === 'tcgp'), [initialSets]);
  const tcgSets    = useMemo(() => initialSets.filter(s => s.seriesId !== 'tcgp'), [initialSets]);
  const activeSets = tab === 'pocket' ? pocketSets : tcgSets;

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const base = activeSets.filter(s => {
      const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.seriesName.toLowerCase().includes(q);
      const matchesImages = !hideNoImages || s.hasImages;
      return matchesSearch && matchesImages;
    });
    return [...base].sort((a, b) => {
      const d = b.seriesIndex !== a.seriesIndex ? b.seriesIndex - a.seriesIndex : b.setIndex - a.setIndex;
      return sort === 'newest' ? d : -d;
    });
  }, [activeSets, search, hideNoImages, sort]);

  // Group by series for display
  const grouped = useMemo(() => {
    const map = new Map<string, { seriesName: string; sets: TcgSetWithSeries[] }>();
    for (const s of filtered) {
      if (!map.has(s.seriesId)) map.set(s.seriesId, { seriesName: s.seriesName, sets: [] });
      map.get(s.seriesId)!.sets.push(s);
    }
    return Array.from(map.values());
  }, [filtered]);

  const loading = initialSets.length === 0;
  const isPocket = tab === 'pocket';
  const accent = isPocket ? '#f5c518' : '#4fc3f7';

  return (
    <div style={{ minHeight: '100vh', background: '#05071a', fontFamily: 'var(--font-inter, sans-serif)' }}>

      {/* ── Hero ── */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        padding: '56px 24px 48px',
        background: 'linear-gradient(180deg, #060c28 0%, #05071a 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        {/* Background orbs */}
        <div style={{ position: 'absolute', top: -60, left: '10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(229,57,53,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: -40, right: '15%', width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,197,24,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
            <div style={{ fontSize: 32 }}>🃏</div>
            <h1 style={{ color: '#e8edf5', fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              Pokémon TCG Sets
            </h1>
          </div>
          <p style={{ color: '#4a5a6a', fontSize: 15, margin: 0 }}>
            {initialSets.length} sets across {new Set(initialSets.map(s => s.seriesId)).size} series
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 64px' }}>

        {/* ── Tabs ── */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 28, marginTop: 8 }}>
          {([['tcg', '🃏', 'Card Game', tcgSets.length], ['pocket', '📱', 'TCG Pocket', pocketSets.length]] as const).map(([t, emoji, label, count]) => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '14px 28px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
              background: 'transparent', border: 'none',
              borderBottom: tab === t
                ? `2px solid ${t === 'pocket' ? '#f5c518' : '#4fc3f7'}`
                : '2px solid transparent',
              color: tab === t ? (t === 'pocket' ? '#f5c518' : '#4fc3f7') : '#4a5a6a',
              transition: 'all 0.15s', marginBottom: -1, display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span>{emoji}</span>
              <span>{label}</span>
              <span style={{
                fontSize: 11, padding: '1px 7px', borderRadius: 20,
                background: tab === t ? (t === 'pocket' ? 'rgba(245,197,24,0.15)' : 'rgba(79,195,247,0.15)') : 'rgba(255,255,255,0.06)',
                color: tab === t ? (t === 'pocket' ? '#f5c518' : '#4fc3f7') : '#3a4a5a',
                fontWeight: 700,
              }}>{count}</span>
            </button>
          ))}
        </div>

        {/* ── Toolbar ── */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3a4a5a', fontSize: 15, pointerEvents: 'none' }}>🔍</span>
            <input
              type="search" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search sets…"
              style={{
                width: '100%', boxSizing: 'border-box',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 10, padding: '10px 14px 10px 36px',
                color: '#e8edf5', fontSize: 14, outline: 'none',
              }}
            />
          </div>

          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value as 'newest' | 'oldest')} style={{
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: 10, padding: '10px 14px', color: '#9aaabf', fontSize: 13,
            outline: 'none', cursor: 'pointer',
          }}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>

          {/* Images only */}
          <button onClick={() => setHideNoImages(h => !h)} style={{
            padding: '10px 16px', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600,
            border: hideNoImages ? `1px solid ${accent}` : '1px solid rgba(255,255,255,0.09)',
            background: hideNoImages ? `${accent}18` : 'rgba(255,255,255,0.04)',
            color: hideNoImages ? accent : '#5a6a7a', transition: 'all 0.15s', whiteSpace: 'nowrap',
          }}>
            🖼 Images only
          </button>
        </div>

        {/* ── Grid / Grouped ── */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14 }}>
            {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#4a5a6a' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 15 }}>No sets match your search.</p>
          </div>
        ) : grouped.map(group => {
          const eraColor = getEraColor(group.sets[0]?.seriesId ?? '');
          return (
            <div key={group.seriesName} style={{ marginBottom: 52, position: 'relative' }}>
              {/* Era ambient glow */}
              <div style={{
                position: 'absolute',
                top: -40, left: '-5%', width: '50%', height: '140%',
                background: `radial-gradient(ellipse at 20% 40%, ${eraColor}0d 0%, transparent 65%)`,
                pointerEvents: 'none', zIndex: 0,
              }} />
              {/* Series header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: 4, height: 18, borderRadius: 2,
                  background: eraColor, flexShrink: 0,
                }} />
                <h2 style={{
                  color: eraColor, fontSize: 11, fontWeight: 800,
                  letterSpacing: '0.14em', textTransform: 'uppercase', margin: 0, whiteSpace: 'nowrap',
                }}>
                  {group.seriesName}
                </h2>
                <div style={{ flex: 1, height: 1, background: `${eraColor}22` }} />
                <span style={{ color: `${eraColor}88`, fontSize: 11, whiteSpace: 'nowrap', fontWeight: 600 }}>
                  {group.sets.length} set{group.sets.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, position: 'relative', zIndex: 1 }}>
                {group.sets.map(set => <SetCard key={set.id} set={set} />)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
