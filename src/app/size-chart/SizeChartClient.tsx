'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { TYPE_COLORS } from '@/lib/types';

interface PokemonSize {
  id: number;
  name: string;
  height: number; // in decimetres from API
  types: string[];
  sprite: string;
}

const HUMAN_HEIGHT = 1.8; // metres
const MAX_DISPLAY_HEIGHT = 14; // metres (Wailord etc)

function debounce<T extends (...args: any[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: Parameters<T>) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }) as T;
}

export default function SizeChartClient() {
  const [pokemon, setPokemon] = useState<PokemonSize[]>([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<{ id: number; name: string }[]>([]);
  const [searching, setSearching] = useState(false);

  const searchPokemonImpl = useCallback(async (q: string) => {
    if (!q || q.length < 2) { setSearchResults([]); return; }
    setSearching(true);
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0`);
      const data = await r.json();
      const q2 = q.toLowerCase();
      const matches = (data.results as { name: string; url: string }[])
        .filter(p => p.name.includes(q2))
        .slice(0, 8)
        .map(p => {
          const parts = p.url.split('/').filter(Boolean);
          return { name: p.name, id: parseInt(parts[parts.length - 1]) };
        })
        .filter(p => p.id <= 1025);
      setSearchResults(matches);
    } catch {}
    setSearching(false);
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const searchPokemon = useCallback(debounce(searchPokemonImpl, 300), [searchPokemonImpl]);

  const addPokemon = useCallback(async (id: number, name: string) => {
    if (pokemon.length >= 6 || pokemon.find(p => p.id === id)) {
      setSearchResults([]);
      setSearch('');
      return;
    }
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await r.json();
      const p: PokemonSize = {
        id,
        name,
        height: data.height, // decimetres
        types: data.types.map((t: any) => t.type.name),
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      };
      setPokemon(prev => [...prev, p]);
    } catch {}
    setSearchResults([]);
    setSearch('');
  }, [pokemon]);

  const removePokemon = (id: number) => setPokemon(prev => prev.filter(p => p.id !== id));

  const maxHeight = Math.max(HUMAN_HEIGHT, ...pokemon.map(p => p.height / 10));
  const scale = Math.min(1, MAX_DISPLAY_HEIGHT / maxHeight);
  const containerHeight = 320;

  function getBarHeight(heightM: number): number {
    const raw = (heightM / maxHeight) * containerHeight * 0.9;
    return Math.max(raw, 20); // minimum 20px so single Pokémon always renders
  }

  return (
    <div style={{ minHeight: '100vh', background: '#05071a', color: '#e8edf5', padding: '24px 16px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 8 }}>Size Comparison</h1>
        <p style={{ color: '#5a6a7a', marginBottom: 24, fontSize: 14 }}>
          Compare up to 6 Pokémon heights. Human silhouette = 1.8m for reference.
        </p>

        {/* Search bar */}
        {pokemon.length < 6 && (
          <div style={{ position: 'relative', maxWidth: 400, marginBottom: 24 }}>
            <input
              type="text"
              placeholder="Search Pokémon to add..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                searchPokemon(e.target.value);
              }}
              style={{
                width: '100%', boxSizing: 'border-box',
                background: '#161b22', border: '1px solid #30363d', borderRadius: 10,
                color: '#e8edf5', fontSize: 15, padding: '10px 16px', outline: 'none',
              }}
            />
            {searching && (
              <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#4a5a6a', fontSize: 12 }}>...</div>
            )}
            {searchResults.length > 0 && (
              <div style={{
                position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100,
                background: '#0d1320', border: '1px solid rgba(79,195,247,0.2)', borderRadius: 8,
                overflow: 'hidden', marginTop: 4, boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
              }}>
                {searchResults.map(r => (
                  <button
                    key={r.id}
                    onClick={() => addPokemon(r.id, r.name)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px', background: 'transparent', border: 'none',
                      color: '#e8edf5', cursor: 'pointer', textAlign: 'left',
                      transition: 'background 0.1s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(79,195,247,0.08)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${r.id}.png`} alt={r.name} width={32} height={32} style={{ imageRendering: 'pixelated' }} />
                    <span style={{ textTransform: 'capitalize', fontSize: 14 }}>{r.name.replace(/-/g, ' ')}</span>
                    <span style={{ color: '#4a5a6a', fontSize: 12, marginLeft: 'auto' }}>#{r.id}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Added pokemon chips */}
        {pokemon.length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
            {pokemon.map(p => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20, padding: '4px 10px 4px 6px',
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`} alt={p.name} width={24} height={24} style={{ imageRendering: 'pixelated' }} />
                <span style={{ fontSize: 13, textTransform: 'capitalize' }}>{p.name.replace(/-/g, ' ')}</span>
                <button onClick={() => removePokemon(p.id)} style={{ background: 'none', border: 'none', color: '#4a5a6a', cursor: 'pointer', fontSize: 14, padding: 0, lineHeight: 1 }}>×</button>
              </div>
            ))}
            <button onClick={() => setPokemon([])} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 20, color: '#ef4444', cursor: 'pointer', padding: '4px 12px', fontSize: 13 }}>Clear all</button>
          </div>
        )}

        {/* Size visualizer */}
        {pokemon.length > 0 ? (
          <div style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 16, padding: '32px 24px 16px', overflowX: 'auto',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 32, minWidth: 'max-content', height: containerHeight + 80, paddingBottom: 40 }}>
              {/* Human reference */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ height: getBarHeight(HUMAN_HEIGHT), display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center' }}>
                  <svg width="40" height={getBarHeight(HUMAN_HEIGHT)} viewBox={`0 0 40 ${Math.round((HUMAN_HEIGHT / maxHeight) * 320 * 0.9)}`} style={{ opacity: 0.4 }}>
                    {/* Simple human silhouette */}
                    <ellipse cx="20" cy="8" rx="8" ry="8" fill="#6a7a8a"/>
                    <rect x="10" y="16" width="20" height="40" rx="4" fill="#6a7a8a"/>
                    <rect x="4" y="18" width="8" height="30" rx="3" fill="#6a7a8a"/>
                    <rect x="28" y="18" width="8" height="30" rx="3" fill="#6a7a8a"/>
                    <rect x="10" y="56" width="8" height="35" rx="3" fill="#6a7a8a"/>
                    <rect x="22" y="56" width="8" height="35" rx="3" fill="#6a7a8a"/>
                  </svg>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: '#6a7a8a', fontWeight: 600 }}>Human</div>
                  <div style={{ fontSize: 11, color: '#4a5a6a' }}>1.8 m</div>
                </div>
              </div>

              {/* Pokémon columns */}
              {pokemon.map(p => {
                const heightM = p.height / 10;
                const barH = getBarHeight(heightM);
                const primaryType = p.types[0];
                const typeColor = TYPE_COLORS[primaryType] ?? '#4fc3f7';
                return (
                  <div key={p.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ height: barH, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', position: 'relative' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.sprite}
                        alt={p.name}
                        style={{
                          height: Math.min(barH, 200),
                          width: 'auto',
                          objectFit: 'contain',
                          filter: `drop-shadow(0 4px 12px ${typeColor}60)`,
                          maxWidth: 120,
                        }}
                      />
                      {/* Height bar */}
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: -16,
                        width: 4,
                        height: barH,
                        background: `linear-gradient(to top, ${typeColor}44, ${typeColor}11)`,
                        borderRadius: 2,
                      }} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <Link href={`/pokemon/${p.id}`} style={{ textDecoration: 'none' }}>
                        <div style={{ fontSize: 13, color: '#e8edf5', fontWeight: 600, textTransform: 'capitalize', marginBottom: 2 }}>
                          {p.name.replace(/-/g, ' ')}
                        </div>
                      </Link>
                      <div style={{ fontSize: 12, color: typeColor, fontWeight: 700 }}>{heightM.toFixed(1)} m</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Scale reference line */}
            <div style={{ borderTop: '1px dashed rgba(255,255,255,0.08)', paddingTop: 8, textAlign: 'center' }}>
              <span style={{ fontSize: 11, color: '#3a4a5a' }}>Heights sourced from PokéAPI</span>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 24px', color: '#4a5a6a' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📏</div>
            <p style={{ fontSize: 15 }}>Search and add up to 6 Pokémon to compare their heights</p>
          </div>
        )}
      </div>
    </div>
  );
}
