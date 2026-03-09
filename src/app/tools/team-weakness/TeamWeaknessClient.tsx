'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { TYPE_COLORS, TYPE_CHART } from '@/lib/types';

const ALL_TYPES = [
  'normal','fire','water','electric','grass','ice','fighting','poison',
  'ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'
];

interface TeamMember {
  id: number;
  name: string;
  types: string[];
  sprite: string;
}

function getDefenseVsAttacker(defTypes: string[], attacker: string): number {
  let mult = 1;
  for (const def of defTypes) mult *= TYPE_CHART[attacker]?.[def] ?? 1;
  return mult;
}

function multColor(mult: number): string {
  if (mult === 0) return '#111820';
  if (mult >= 4) return 'rgba(239,68,68,0.4)';
  if (mult >= 2) return 'rgba(249,115,22,0.3)';
  if (mult <= 0.25) return 'rgba(96,165,250,0.35)';
  if (mult <= 0.5) return 'rgba(96,165,250,0.2)';
  return 'rgba(255,255,255,0.04)';
}

function multTextColor(mult: number): string {
  if (mult === 0) return '#4ade80';
  if (mult >= 4) return '#ef4444';
  if (mult >= 2) return '#f97316';
  if (mult <= 0.25) return '#93c5fd';
  if (mult <= 0.5) return '#60a5fa';
  return '#4a5a6a';
}

function multLabel(mult: number): string {
  if (mult === 0) return '0×';
  if (mult === 4) return '4×';
  if (mult === 2) return '2×';
  if (mult === 1) return '—';
  if (mult === 0.5) return '½';
  if (mult === 0.25) return '¼';
  return `${mult}×`;
}

function debounce<T extends (...args: any[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: Parameters<T>) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }) as T;
}

export default function TeamWeaknessClient() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<{ id: number; name: string }[]>([]);
  const [searching, setSearching] = useState(false);

  const searchPokemonImpl = useCallback(async (q: string) => {
    if (!q || q.length < 2) { setSearchResults([]); return; }
    setSearching(true);
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=1025`);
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

  const addMember = useCallback(async (id: number, name: string) => {
    if (team.length >= 6 || team.find(p => p.id === id)) {
      setSearchResults([]); setSearch(''); return;
    }
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await r.json();
      setTeam(prev => [...prev, {
        id, name,
        types: data.types.map((t: any) => t.type.name),
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      }]);
    } catch {}
    setSearchResults([]); setSearch('');
  }, [team]);

  // Compute team defense matrix: for each attacker type, how many team members are weak/resist/immune
  const teamAnalysis = ALL_TYPES.map(atk => {
    const mults = team.map(m => getDefenseVsAttacker(m.types, atk));
    const doubleWeak = mults.filter(m => m >= 4).length;
    const weak = mults.filter(m => m === 2).length;
    const resist = mults.filter(m => m <= 0.5 && m > 0).length;
    const immune = mults.filter(m => m === 0).length;
    const totalTeam = team.length;
    return { atk, mults, doubleWeak, weak, resist, immune, totalTeam };
  }).sort((a, b) => (b.doubleWeak * 2 + b.weak) - (a.doubleWeak * 2 + a.weak));

  // Coverage suggestions: types that would resist team's biggest weaknesses
  const biggestWeaknesses = teamAnalysis.filter(a => a.doubleWeak > 0 || a.weak >= 2).map(a => a.atk);
  const coverageSuggestions = ALL_TYPES.filter(t => {
    // Types that resist the biggest weaknesses (when used as defender)
    return biggestWeaknesses.every(weak => (TYPE_CHART[weak]?.[t] ?? 1) <= 0.5);
  }).slice(0, 5);

  return (
    <div style={{ minHeight: '100vh', background: '#05071a', color: '#e8edf5', padding: '24px 16px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 8 }}>Team Weakness Analyzer</h1>
        <p style={{ color: '#5a6a7a', marginBottom: 24, fontSize: 14 }}>
          Add up to 6 Pokémon to analyze your team's collective defensive weaknesses.
        </p>

        {/* Search */}
        {team.length < 6 && (
          <div style={{ position: 'relative', maxWidth: 400, marginBottom: 20 }}>
            <input
              type="text"
              placeholder="Add Pokémon to your team..."
              value={search}
              onChange={e => { setSearch(e.target.value); searchPokemon(e.target.value); }}
              style={{ width: '100%', boxSizing: 'border-box', background: '#161b22', border: '1px solid #30363d', borderRadius: 10, color: '#e8edf5', fontSize: 15, padding: '10px 16px', outline: 'none' }}
            />
            {searching && <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#4a5a6a', fontSize: 12 }}>...</div>}
            {searchResults.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100, background: '#0d1320', border: '1px solid rgba(79,195,247,0.2)', borderRadius: 8, overflow: 'hidden', marginTop: 4, boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                {searchResults.map(r => (
                  <button key={r.id} onClick={() => addMember(r.id, r.name)}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: 'transparent', border: 'none', color: '#e8edf5', cursor: 'pointer', textAlign: 'left' }}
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

        {/* Team display */}
        {team.length > 0 && (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
            {team.map(m => (
              <div key={m.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, position: 'relative', minWidth: 100 }}>
                <button onClick={() => setTeam(prev => prev.filter(p => p.id !== m.id))}
                  style={{ position: 'absolute', top: 4, right: 6, background: 'none', border: 'none', color: '#4a5a6a', cursor: 'pointer', fontSize: 16, lineHeight: 1, padding: 0 }}>×</button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${m.id}.png`} alt={m.name} width={64} height={64} style={{ imageRendering: 'pixelated' }} />
                <Link href={`/pokemon/${m.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ fontSize: 12, color: '#e8edf5', textTransform: 'capitalize', textAlign: 'center', fontWeight: 600 }}>{m.name.replace(/-/g, ' ')}</div>
                </Link>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
                  {m.types.map(t => <span key={t} style={{ background: TYPE_COLORS[t] ?? '#888', color: '#fff', borderRadius: 10, padding: '1px 6px', fontSize: 9, fontWeight: 700, textTransform: 'capitalize' }}>{t}</span>)}
                </div>
              </div>
            ))}
            {Array.from({ length: 6 - team.length }).map((_, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 12, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 100, minHeight: 120 }}>
                <span style={{ color: '#3a4a5a', fontSize: 24 }}>+</span>
              </div>
            ))}
          </div>
        )}

        {team.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px', color: '#4a5a6a' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🛡️</div>
            <p style={{ fontSize: 15 }}>Add Pokémon to your team to analyze weaknesses</p>
          </div>
        ) : (
          <>
            {/* Weakness table */}
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, margin: 0 }}>Defensive Coverage</h2>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, color: '#4a5a6a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Attacker</th>
                      {team.map(m => (
                        <th key={m.id} style={{ padding: '8px 10px', textAlign: 'center', fontSize: 11, color: '#7a8a9a' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${m.id}.png`} alt={m.name} width={28} height={28} style={{ imageRendering: 'pixelated' }} />
                            <span style={{ textTransform: 'capitalize', fontSize: 9, whiteSpace: 'nowrap', maxWidth: 60, overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.name.split('-')[0]}</span>
                          </div>
                        </th>
                      ))}
                      <th style={{ padding: '10px 12px', textAlign: 'center', fontSize: 11, color: '#ef4444', fontWeight: 700 }}>Weak</th>
                      <th style={{ padding: '10px 12px', textAlign: 'center', fontSize: 11, color: '#60a5fa', fontWeight: 700 }}>Resist</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamAnalysis.map(({ atk, mults, doubleWeak, weak, resist, immune }) => {
                      const totalWeak = doubleWeak + weak;
                      const totalResist = resist + immune;
                      const isBad = totalWeak >= 3;
                      const isGood = totalResist >= 3;
                      return (
                        <tr key={atk} style={{ background: isBad ? 'rgba(239,68,68,0.05)' : isGood ? 'rgba(96,165,250,0.05)' : 'transparent', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                          <td style={{ padding: '8px 16px' }}>
                            <span style={{ background: TYPE_COLORS[atk] ?? '#888', color: '#fff', borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{atk}</span>
                          </td>
                          {mults.map((mult, i) => (
                            <td key={i} style={{ padding: '8px 10px', textAlign: 'center' }}>
                              <div style={{ background: multColor(mult), color: multTextColor(mult), borderRadius: 4, padding: '2px 6px', fontSize: 12, fontWeight: 700, display: 'inline-block', minWidth: 24 }}>
                                {multLabel(mult)}
                              </div>
                            </td>
                          ))}
                          <td style={{ padding: '8px 12px', textAlign: 'center', fontSize: 13, fontWeight: 700, color: totalWeak > 0 ? '#ef4444' : '#3a4a5a' }}>
                            {totalWeak > 0 ? totalWeak : '—'}
                            {doubleWeak > 0 && <span style={{ fontSize: 10, color: '#ef4444', display: 'block' }}>({doubleWeak}×4×)</span>}
                          </td>
                          <td style={{ padding: '8px 12px', textAlign: 'center', fontSize: 13, fontWeight: 700, color: totalResist > 0 ? '#60a5fa' : '#3a4a5a' }}>
                            {totalResist > 0 ? totalResist : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Coverage suggestions */}
            {biggestWeaknesses.length > 0 && (
              <div style={{ background: 'rgba(79,195,247,0.05)', border: '1px solid rgba(79,195,247,0.15)', borderRadius: 12, padding: 20 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
                  🛡️ Coverage Gaps
                </h3>
                <p style={{ color: '#6a7a8a', fontSize: 13, marginBottom: 12 }}>
                  Your team has significant weaknesses to:
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                  {biggestWeaknesses.map(t => (
                    <span key={t} style={{ background: TYPE_COLORS[t] ?? '#888', color: '#fff', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{t}</span>
                  ))}
                </div>
                {coverageSuggestions.length > 0 && (
                  <>
                    <p style={{ color: '#6a7a8a', fontSize: 13, marginBottom: 8 }}>
                      Consider adding a Pokémon with these defensive types to improve coverage:
                    </p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {coverageSuggestions.map(t => (
                        <span key={t} style={{ background: TYPE_COLORS[t] ?? '#888', color: '#fff', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{t}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
