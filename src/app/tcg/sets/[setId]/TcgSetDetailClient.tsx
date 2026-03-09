'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

const ERA_COLORS: Record<string, string> = {
  base:'#e53935',misc:'#c62828',gym:'#00897b',neo:'#43a047',lc:'#8e24aa',
  ecard:'#3949ab',ex:'#f57c00',pop:'#5c6bc0',tk:'#e91e63',dp:'#1565c0',
  pl:'#6a1b9a',hgss:'#f9a825',col:'#00695c',bw:'#546e7a',mc:'#ff8f00',
  xy:'#1976d2',sm:'#d84315',swsh:'#b71c1c',sv:'#7b1fa2',tcgp:'#f5c518',me:'#00838f',
};
function getEraColor(seriesId?: string) { return ERA_COLORS[seriesId ?? ''] ?? '#4fc3f7'; }

interface TcgSetData {
  id: string;
  name: string;
  logo?: string;
  symbol?: string;
  releaseDate?: string;
  serie?: { id: string; name: string };
  legal?: { standard?: boolean; expanded?: boolean };
  cardCount?: { total: number; official: number };
}

interface TcgCardSummary {
  id: string;
  localId: string;
  name: string;
  image?: string;
  rarity?: string;
}

interface TcgCardFull {
  id: string;
  localId: string;
  name: string;
  image?: string;
  rarity?: string;
  hp?: number;
  types?: string[];
  illustrator?: string;
  attacks?: { name: string; damage?: string | number; cost?: string[]; effect?: string }[];
  weaknesses?: { type: string; value: string }[];
  resistances?: { type: string; value: string }[];
  retreat?: number;
}

function CardModal({ cardId, onClose }: { cardId: string; onClose: () => void }) {
  const [card, setCard] = useState<TcgCardFull | null>(null);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    fetch(`https://api.tcgdex.net/v2/en/cards/${cardId}`)
      .then(r => r.json())
      .then(setCard)
      .catch(() => {});
    return () => document.removeEventListener('keydown', h);
  }, [cardId, onClose]);

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#0d1235', border: '1px solid rgba(79,195,247,0.2)',
        borderRadius: 16, padding: 24, maxWidth: 560, width: '100%',
        maxHeight: '90vh', overflowY: 'auto', display: 'flex', gap: 24,
        flexWrap: 'wrap',
      }}>
        {card ? (
          <>
            {card.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`${card.image}/high.webp`} alt={card.name}
                style={{ width: 220, borderRadius: 10, flexShrink: 0 }}
                onError={e => { (e.target as HTMLImageElement).src = `${card.image}.png`; }}
              />
            )}
            <div style={{ flex: 1, minWidth: 180 }}>
              <h3 style={{ color: '#e8edf5', margin: '0 0 4px', fontSize: 18, fontWeight: 700 }}>{card.name}</h3>
              {card.hp && <p style={{ color: '#ef4444', fontWeight: 700, margin: '0 0 8px' }}>HP {card.hp}</p>}
              {card.rarity && <p style={{ color: '#9aaabf', fontSize: 12, margin: '0 0 12px' }}>{card.rarity}</p>}
              {card.attacks && card.attacks.length > 0 && (
                <div style={{ marginBottom: 12 }}>
                  <p style={{ color: '#4fc3f7', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', margin: '0 0 6px' }}>ATTACKS</p>
                  {card.attacks.map((a, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 6, padding: '6px 10px', marginBottom: 4 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#e8edf5', fontWeight: 600, fontSize: 13 }}>{a.name}</span>
                        {a.damage && <span style={{ color: '#ef4444', fontWeight: 700 }}>{a.damage}</span>}
                      </div>
                      {a.effect && <p style={{ color: '#7a8a9a', fontSize: 12, margin: '4px 0 0' }}>{a.effect}</p>}
                    </div>
                  ))}
                </div>
              )}
              {card.weaknesses && card.weaknesses.length > 0 && (
                <p style={{ color: '#ef4444', fontSize: 12, margin: '0 0 4px' }}>
                  Weakness: {card.weaknesses.map(w => `${w.type} ${w.value}`).join(', ')}
                </p>
              )}
              {card.illustrator && (
                <p style={{ color: '#5a6a7a', fontSize: 12, margin: '8px 0 0' }}>🎨 {card.illustrator}</p>
              )}
            </div>
          </>
        ) : (
          <div style={{ color: '#5a6a7a', padding: 40, textAlign: 'center', width: '100%' }}>Loading card...</div>
        )}
      </div>
    </div>
  );
}

function SetCardThumb({ card, onClick }: { card: TcgCardSummary; onClick: () => void }) {
  const [imgSrc, setImgSrc] = useState(card.image ? `${card.image}/low.webp` : null);
  const [imgFailed, setImgFailed] = useState(!card.image);

  return (
    <div onClick={onClick}
      style={{
        background: '#0d1235', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 10, overflow: 'hidden', cursor: 'pointer',
        transition: 'border-color 0.2s, transform 0.2s',
      }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(79,195,247,0.4)'; el.style.transform = 'scale(1.03)'; }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(255,255,255,0.07)'; el.style.transform = 'scale(1)'; }}
    >
      {imgFailed || !imgSrc ? (
        /* No image — show a styled placeholder with card name */
        <div style={{
          aspectRatio: '2/3', background: 'linear-gradient(135deg, #0d1a3a, #091228)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 8, padding: 12,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ fontSize: 28 }}>🃏</div>
          <p style={{ color: '#9aaabf', fontSize: 11, fontWeight: 600, textAlign: 'center', margin: 0, lineHeight: 1.4 }}>{card.name}</p>
          <p style={{ color: '#3a4a5a', fontSize: 10, margin: 0 }}>#{card.localId}</p>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imgSrc} alt={card.name} style={{ width: '100%', display: 'block' }} loading="lazy"
          onError={() => {
            if (imgSrc.includes('/low.webp')) setImgSrc(`${card.image}.png`);
            else setImgFailed(true);
          }}
        />
      )}
      <div style={{ padding: '8px 10px' }}>
        <p style={{ color: '#e8edf5', fontSize: 12, fontWeight: 600, margin: '0 0 2px', lineHeight: 1.3 }}>{card.name}</p>
        <p style={{ color: '#5a6a7a', fontSize: 11, margin: 0 }}>#{card.localId}</p>
      </div>
    </div>
  );
}

export default function TcgSetDetailClient({
  setId,
  initialSetData = null,
  initialCards = [],
}: {
  setId: string;
  initialSetData?: TcgSetData | null;
  initialCards?: TcgCardSummary[];
}) {
  const PAGE_SIZE = 24;
  const [setData, setSetData] = useState<TcgSetData | null>(initialSetData);
  const [cards, setCards] = useState<TcgCardSummary[]>(initialCards);
  const [loading, setLoading] = useState(!initialSetData);
  const [error, setError] = useState<string | null>(null);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'number' | 'name' | 'rarity'>('number');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (initialSetData) return;
    fetch(`https://api.tcgdex.net/v2/en/sets/${setId}`)
      .then(r => r.json())
      .then(d => { setSetData(d); setCards(d.cards ?? []); setLoading(false); })
      .catch(e => { setError(String(e)); setLoading(false); });
  }, [setId, initialSetData]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const searched = !q ? cards : cards.filter(c => c.name.toLowerCase().includes(q) || c.localId.includes(q));
    return [...searched].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'rarity') return (a.rarity ?? 'z').localeCompare(b.rarity ?? 'z');
      // number (default) — sort by localId numerically
      return (parseInt(a.localId) || 0) - (parseInt(b.localId) || 0);
    });
  }, [cards, search, sort]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#05071a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#5a6a7a' }}>Loading set...</p>
    </div>
  );

  if (error || !setData) return (
    <div style={{ minHeight: '100vh', background: '#05071a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', color: '#5a6a7a' }}>
        <p>Could not load set.</p>
        <Link href="/tcg/sets" style={{ color: getEraColor(setData?.serie?.id) }}>← Back to Sets</Link>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#05071a', padding: '32px 24px', fontFamily: 'var(--font-inter, sans-serif)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Era ambient glow */}
        {(() => { const ec = getEraColor(setData?.serie?.id); return (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 400, background: `radial-gradient(ellipse at 20% 0%, ${ec}10 0%, transparent 60%)`, pointerEvents: 'none', zIndex: 0 }} />
        ); })()}
        {/* Back */}
        <Link href="/tcg/sets" style={{ color: '#4fc3f7', fontSize: 13, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: 24 }}>
          ← All Sets
        </Link>

        {/* Set header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          {setData.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${setData.logo}.webp`} alt={setData.name}
              style={{ height: 60, objectFit: 'contain' }}
              onError={e => {
                const img = e.target as HTMLImageElement;
                if (img.src.endsWith('.webp')) img.src = `${setData!.logo}.png`;
                else img.style.display = 'none';
              }}
            />
          )}
          <div>
            <h1 style={{ color: '#e8edf5', fontSize: 24, fontWeight: 700, margin: '0 0 4px', borderLeft: `3px solid ${getEraColor(setData.serie?.id)}`, paddingLeft: 12 }}>{setData.name}</h1>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              {setData.serie && <span style={{ color: '#5a6a7a', fontSize: 13 }}>{setData.serie.name}</span>}
              {setData.releaseDate && <span style={{ color: '#3a4a5a', fontSize: 13 }}>{setData.releaseDate}</span>}
              {(setData.cardCount || cards.length > 0) && (
                <span style={{ color: getEraColor(setData.serie?.id), fontSize: 13 }}>
                  {cards.length > 0 && (!setData.cardCount?.official || setData.cardCount.official === 0)
                    ? `${cards.length} cards`
                    : setData.cardCount?.official
                    ? `${setData.cardCount.official} cards`
                    : null}
                </span>
              )}
              {setData.legal?.standard && <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 4, background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)' }}>Standard</span>}
              {setData.legal?.expanded && <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 4, background: 'rgba(251,191,36,0.15)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.3)' }}>Expanded</span>}
            </div>
          </div>
        </div>

        {/* Search + Sort */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search cards..."
            style={{
              width: 240, padding: '9px 14px',
              background: '#0d1235', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8, color: '#e8edf5', fontSize: 14, outline: 'none', boxSizing: 'border-box',
            }}
          />
          <select value={sort} onChange={e => { setSort(e.target.value as 'number' | 'name' | 'rarity'); setPage(1); }}
            style={{
              background: '#0d1235', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8, padding: '9px 12px', color: '#e8edf5',
              fontSize: 13, outline: 'none', cursor: 'pointer',
            }}
          >
            <option value="number">Sort: Card #</option>
            <option value="name">Sort: Name</option>
            <option value="rarity">Sort: Rarity</option>
          </select>
        </div>

        {/* Card grid */}
        {cards.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: '#5a6a7a' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🃏</div>
            <p style={{ fontSize: 16, color: '#7a8a9a', marginBottom: 8 }}>No card data available for this set</p>
            <p style={{ fontSize: 13, marginBottom: 24 }}>TCGdex hasn&apos;t added card images for <strong style={{ color: '#9aaabf' }}>{setData?.name}</strong> yet.</p>
            <a
              href={`https://www.tcgplayer.com/search/pokemon/product?productLineName=pokemon&q=${encodeURIComponent(setData?.name ?? '')}&view=grid`}
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-block', padding: '10px 24px', borderRadius: 8,
                background: 'rgba(79,195,247,0.1)', border: '1px solid rgba(79,195,247,0.3)',
                color: '#4fc3f7', textDecoration: 'none', fontSize: 13, fontWeight: 600,
              }}
            >View on TCGPlayer →</a>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10 }}>
            {visible.map(card => (
              <SetCardThumb key={card.id} card={card} onClick={() => setSelectedCardId(card.id)} />
            ))}
          </div>
        )}

        {/* Load more */}
        {hasMore && (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button onClick={() => setPage(p => p + 1)} style={{
              padding: '12px 36px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600,
              background: 'rgba(79,195,247,0.1)', border: '1px solid rgba(79,195,247,0.3)',
              color: '#4fc3f7', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(79,195,247,0.2)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(79,195,247,0.1)'; }}
            >
              Load more ({filtered.length - visible.length} remaining)
            </button>
          </div>
        )}

        {/* Modal */}
        {selectedCardId && (
          <CardModal cardId={selectedCardId} onClose={() => setSelectedCardId(null)} />
        )}
      </div>
    </div>
  );
}
