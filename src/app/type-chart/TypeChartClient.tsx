'use client';

import { useState } from 'react';
import { TYPE_COLORS, TYPE_CHART } from '@/lib/types';

const ALL_TYPES = [
  'normal','fire','water','electric','grass','ice','fighting','poison',
  'ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'
];

function getEffectiveness(atk: string, def: string): number {
  return TYPE_CHART[atk]?.[def] ?? 1;
}

function getCombinedDefense(type1: string, type2: string | null): Record<string, number> {
  const result: Record<string, number> = {};
  for (const atk of ALL_TYPES) {
    let mult = TYPE_CHART[atk]?.[type1] ?? 1;
    if (type2) mult *= TYPE_CHART[atk]?.[type2] ?? 1;
    result[atk] = mult;
  }
  return result;
}

function cellColor(mult: number): string {
  if (mult === 0) return '#111820';
  if (mult === 4) return 'rgba(239,68,68,0.35)';
  if (mult === 2) return 'rgba(249,115,22,0.25)';
  if (mult === 1) return 'rgba(255,255,255,0.04)';
  if (mult === 0.5) return 'rgba(96,165,250,0.2)';
  if (mult === 0.25) return 'rgba(96,165,250,0.3)';
  return 'rgba(255,255,255,0.04)';
}

function cellText(mult: number): string {
  if (mult === 0) return '0×';
  if (mult === 4) return '4×';
  if (mult === 2) return '2×';
  if (mult === 1) return '1×';
  if (mult === 0.5) return '½×';
  if (mult === 0.25) return '¼×';
  return `${mult}×`;
}

function cellTextColor(mult: number): string {
  if (mult === 0) return '#4ade80';
  if (mult === 4) return '#ef4444';
  if (mult === 2) return '#f97316';
  if (mult === 1) return '#4a5a6a';
  if (mult === 0.5) return '#60a5fa';
  if (mult === 0.25) return '#93c5fd';
  return '#4a5a6a';
}

export default function TypeChartClient() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [hoveredCol, setHoveredCol] = useState<string | null>(null);
  const [dualType1, setDualType1] = useState('water');
  const [dualType2, setDualType2] = useState<string>('flying');

  const dualDefense = getCombinedDefense(dualType1, dualType2);

  const grouped: Record<string, string[]> = { '4×': [], '2×': [], '1×': [], '½×': [], '¼×': [], '0×': [] };
  for (const [atk, mult] of Object.entries(dualDefense)) {
    if (mult === 4) grouped['4×'].push(atk);
    else if (mult === 2) grouped['2×'].push(atk);
    else if (mult === 1) grouped['1×'].push(atk);
    else if (mult === 0.5) grouped['½×'].push(atk);
    else if (mult === 0.25) grouped['¼×'].push(atk);
    else if (mult === 0) grouped['0×'].push(atk);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#05071a', color: '#e8edf5', padding: '24px 16px 60px' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 8 }}>Type Chart</h1>
        <p style={{ color: '#5a6a7a', marginBottom: 32, fontSize: 14 }}>
          Rows = Attacking type · Columns = Defending type · Click row/col to highlight
        </p>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          {[
            { label: '0× immune', bg: '#111820', color: '#4ade80' },
            { label: '½× not very effective', bg: 'rgba(96,165,250,0.2)', color: '#60a5fa' },
            { label: '1× normal', bg: 'rgba(255,255,255,0.04)', color: '#4a5a6a' },
            { label: '2× super effective', bg: 'rgba(249,115,22,0.25)', color: '#f97316' },
            { label: '4× double weakness', bg: 'rgba(239,68,68,0.35)', color: '#ef4444' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 24, height: 16, background: l.bg, border: `1px solid ${l.color}44`, borderRadius: 3 }} />
              <span style={{ fontSize: 11, color: '#6a7a8a' }}>{l.label}</span>
            </div>
          ))}
        </div>

        {/* The big table */}
        <div style={{ overflowX: 'auto', marginBottom: 48 }}>
          <table style={{ borderCollapse: 'collapse', minWidth: 900 }}>
            <thead>
              <tr>
                <th style={{ width: 80, minWidth: 80, padding: '4px 8px', fontSize: 9, color: '#3a4a5a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center', verticalAlign: 'bottom' }}>
                  ATK ↓ DEF →
                </th>
                {ALL_TYPES.map(def => (
                  <th
                    key={def}
                    onClick={() => setHoveredCol(hoveredCol === def ? null : def)}
                    style={{
                      padding: '4px 2px',
                      cursor: 'pointer',
                      opacity: hoveredCol && hoveredCol !== def ? 0.4 : 1,
                      transition: 'opacity 0.15s',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 2,
                    }}>
                      <div style={{
                        background: TYPE_COLORS[def],
                        color: '#fff',
                        borderRadius: 4,
                        fontSize: 9,
                        fontWeight: 700,
                        padding: '2px 4px',
                        textTransform: 'capitalize',
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                        height: 60,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minWidth: 20,
                      }}>{def}</div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ALL_TYPES.map(atk => (
                <tr
                  key={atk}
                  onClick={() => setHoveredRow(hoveredRow === atk ? null : atk)}
                  style={{
                    cursor: 'pointer',
                    opacity: hoveredRow && hoveredRow !== atk ? 0.4 : 1,
                    transition: 'opacity 0.15s',
                  }}
                >
                  <td style={{ padding: '2px 6px', whiteSpace: 'nowrap' }}>
                    <span style={{
                      background: TYPE_COLORS[atk],
                      color: '#fff',
                      borderRadius: 4,
                      fontSize: 9,
                      fontWeight: 700,
                      padding: '2px 7px',
                      textTransform: 'capitalize',
                      display: 'inline-block',
                    }}>{atk}</span>
                  </td>
                  {ALL_TYPES.map(def => {
                    const mult = getEffectiveness(atk, def);
                    const isHighlighted = hoveredRow === atk || hoveredCol === def;
                    return (
                      <td
                        key={def}
                        style={{
                          width: 36,
                          height: 28,
                          textAlign: 'center',
                          fontSize: 10,
                          fontWeight: 700,
                          background: isHighlighted ? cellColor(mult).replace('0.04', '0.12').replace('0.25', '0.45').replace('0.2', '0.4').replace('0.25', '0.45').replace('0.35', '0.55') : cellColor(mult),
                          color: cellTextColor(mult),
                          border: '1px solid rgba(255,255,255,0.04)',
                          transition: 'background 0.15s',
                          padding: 0,
                        }}
                      >
                        {mult !== 1 ? cellText(mult) : ''}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dual Type Calculator */}
        <div style={{ background: 'rgba(79,195,247,0.05)', border: '1px solid rgba(79,195,247,0.2)', borderRadius: 12, padding: 24 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 16 }}>
            Dual Type Calculator
          </h2>
          <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <label style={{ fontSize: 11, color: '#5a6a7a', fontWeight: 700, display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Type 1</label>
              <select
                value={dualType1}
                onChange={e => setDualType1(e.target.value)}
                style={{ background: '#0d1320', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e8edf5', padding: '8px 12px', fontSize: 14, cursor: 'pointer' }}
              >
                {ALL_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div style={{ fontSize: 24, color: '#4a5a6a', marginTop: 20 }}>+</div>
            <div>
              <label style={{ fontSize: 11, color: '#5a6a7a', fontWeight: 700, display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Type 2</label>
              <select
                value={dualType2}
                onChange={e => setDualType2(e.target.value)}
                style={{ background: '#0d1320', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e8edf5', padding: '8px 12px', fontSize: 14, cursor: 'pointer' }}
              >
                {ALL_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
              <span style={{ background: TYPE_COLORS[dualType1], color: '#fff', borderRadius: 6, padding: '4px 12px', fontSize: 13, fontWeight: 700, textTransform: 'capitalize' }}>{dualType1}</span>
              <span style={{ background: TYPE_COLORS[dualType2], color: '#fff', borderRadius: 6, padding: '4px 12px', fontSize: 13, fontWeight: 700, textTransform: 'capitalize' }}>{dualType2}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: '4× (double weakness)', key: '4×', color: '#ef4444' },
              { label: '2× (weakness)', key: '2×', color: '#f97316' },
              { label: '½× (resistant)', key: '½×', color: '#60a5fa' },
              { label: '¼× (doubly resistant)', key: '¼×', color: '#93c5fd' },
              { label: '0× (immune)', key: '0×', color: '#4ade80' },
            ].map(({ label, key, color }) => grouped[key].length > 0 ? (
              <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color, width: 160, flexShrink: 0 }}>{label}</span>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {grouped[key].map(t => (
                    <span key={t} style={{ background: TYPE_COLORS[t], color: '#fff', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{t}</span>
                  ))}
                </div>
              </div>
            ) : null)}
            {grouped['1×'].length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#4a5a6a', width: 160, flexShrink: 0 }}>1× (neutral)</span>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {grouped['1×'].map(t => (
                    <span key={t} style={{ background: 'rgba(255,255,255,0.08)', color: '#6a7a8a', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{t}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
