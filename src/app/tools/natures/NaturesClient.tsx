'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import styles from '../tools.module.css';
import natStyles from './natures.module.css';

const ALL_NATURES = [
  { name: 'Hardy',   plus: null,             minus: null },
  { name: 'Lonely',  plus: 'attack',         minus: 'defense' },
  { name: 'Brave',   plus: 'attack',         minus: 'speed' },
  { name: 'Adamant', plus: 'attack',         minus: 'special-attack' },
  { name: 'Naughty', plus: 'attack',         minus: 'special-defense' },
  { name: 'Bold',    plus: 'defense',        minus: 'attack' },
  { name: 'Docile',  plus: null,             minus: null },
  { name: 'Relaxed', plus: 'defense',        minus: 'speed' },
  { name: 'Impish',  plus: 'defense',        minus: 'special-attack' },
  { name: 'Lax',     plus: 'defense',        minus: 'special-defense' },
  { name: 'Timid',   plus: 'speed',          minus: 'attack' },
  { name: 'Hasty',   plus: 'speed',          minus: 'defense' },
  { name: 'Serious', plus: null,             minus: null },
  { name: 'Jolly',   plus: 'speed',          minus: 'special-attack' },
  { name: 'Naive',   plus: 'speed',          minus: 'special-defense' },
  { name: 'Modest',  plus: 'special-attack', minus: 'attack' },
  { name: 'Mild',    plus: 'special-attack', minus: 'defense' },
  { name: 'Quiet',   plus: 'special-attack', minus: 'speed' },
  { name: 'Bashful', plus: null,             minus: null },
  { name: 'Rash',    plus: 'special-attack', minus: 'special-defense' },
  { name: 'Calm',    plus: 'special-defense',minus: 'attack' },
  { name: 'Gentle',  plus: 'special-defense',minus: 'defense' },
  { name: 'Sassy',   plus: 'special-defense',minus: 'speed' },
  { name: 'Careful', plus: 'special-defense',minus: 'special-attack' },
  { name: 'Quirky',  plus: null,             minus: null },
];

const STAT_KEYS = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'] as const;
const STAT_LABELS: Record<string, string> = {
  hp: 'HP', attack: 'Atk', defense: 'Def',
  'special-attack': 'SpAtk', 'special-defense': 'SpDef', speed: 'Speed',
};

function calcFinalStat(base: number, stat: string, level: number, ev: number, iv: number, natureMod: number): number {
  if (stat === 'hp') return Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
  return Math.floor((Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5) * natureMod);
}

function calcRequiredEV(base: number, stat: string, target: number, level: number, iv: number, natureMod: number): number {
  // Binary search for EV
  let lo = 0, hi = 252;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const val = calcFinalStat(base, stat, level, mid, iv, natureMod);
    if (val >= target) hi = mid;
    else lo = mid + 1;
  }
  // Round up to multiple of 4
  return Math.min(252, Math.ceil(lo / 4) * 4);
}

export default function NaturesClient() {
  const searchParams = useSearchParams();
  const pokemonParam = searchParams.get('pokemon');

  const [level, setLevel] = useState('50');
  const [baseStats, setBaseStats] = useState<Record<string, string>>({
    hp: '', attack: '', defense: '', 'special-attack': '', 'special-defense': '', speed: '',
  });
  const [desiredStats, setDesiredStats] = useState<Record<string, string>>({
    hp: '', attack: '', defense: '', 'special-attack': '', 'special-defense': '', speed: '',
  });
  const [loading, setLoading] = useState(false);
  const [pokemonName, setPokemonName] = useState('');

  // Fetch pokemon base stats if param provided
  useEffect(() => {
    if (!pokemonParam) return;
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonParam}`)
      .then(r => r.json())
      .then(data => {
        const stats: Record<string, string> = {};
        for (const s of data.stats) {
          stats[s.stat.name] = String(s.base_stat);
        }
        setBaseStats(prev => ({ ...prev, ...stats }));
        setPokemonName(data.name);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [pokemonParam]);

  const lvl = parseInt(level) || 50;

  // Determine recommended nature based on which stats user wants to maximize/minimize
  const hasInput = STAT_KEYS.some(k => desiredStats[k] && baseStats[k]);

  const recommended = hasInput ? ALL_NATURES.filter(nature => {
    for (const stat of STAT_KEYS) {
      if (!desiredStats[stat] || !baseStats[stat]) continue;
      const target = parseInt(desiredStats[stat]);
      const base = parseInt(baseStats[stat]);
      const plusMod = nature.plus === stat ? 1.1 : (nature.minus === stat ? 0.9 : 1.0);
      const neutralMod = 1.0;
      const withNature = calcFinalStat(base, stat, lvl, 252, 31, plusMod);
      const withoutNature = calcFinalStat(base, stat, lvl, 252, 31, neutralMod);
      if (target > withoutNature && withNature < target) return false;
    }
    return true;
  }) : [];

  // Best nature = one that boosts the stat we need most
  const bestNature = recommended[0];

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} /><div className={styles.dotYellow} /><div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>🌿 Natures Calculator</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Natures Calculator</h1>
          <p className={styles.subtitle}>
            {pokemonName ? `Pre-filled for ${pokemonName.replace(/-/g, ' ')}` : 'Enter base stats and desired final stats to find the best nature.'}
          </p>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Setup</h2>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <div style={{ flex: 1 }}>
              <label className={styles.label}>Level</label>
              <input type="number" className={styles.input} value={level} onChange={e => setLevel(e.target.value)} min="1" max="100" />
            </div>
          </div>

          <div className={natStyles.statsTable}>
            <div className={natStyles.statsHeader}>
              <span>Stat</span>
              <span>Base Stat</span>
              <span>Desired Final Stat</span>
            </div>
            {STAT_KEYS.map(stat => (
              <div key={stat} className={natStyles.statsRow}>
                <span className={natStyles.statName}>{STAT_LABELS[stat]}</span>
                <input
                  type="number"
                  className={natStyles.statInput}
                  placeholder="Base"
                  value={baseStats[stat]}
                  onChange={e => setBaseStats(prev => ({ ...prev, [stat]: e.target.value }))}
                  min="1" max="255"
                />
                <input
                  type="number"
                  className={natStyles.statInput}
                  placeholder="Desired"
                  value={desiredStats[stat]}
                  onChange={e => setDesiredStats(prev => ({ ...prev, [stat]: e.target.value }))}
                  min="1"
                />
              </div>
            ))}
          </div>
        </div>

        {/* All 25 Natures table */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>All 25 Natures</h2>
          <div className={natStyles.naturesGrid}>
            <div className={natStyles.naturesHeader}>
              <span>Nature</span><span>+ Stat</span><span>− Stat</span>
            </div>
            {ALL_NATURES.map(n => {
              const isRecommended = recommended.some(r => r.name === n.name);
              const isNeutral = !n.plus && !n.minus;
              return (
                <div
                  key={n.name}
                  className={`${natStyles.natureRow} ${isRecommended ? natStyles.recommended : ''} ${isNeutral ? natStyles.neutral : ''}`}
                >
                  <span className={natStyles.natureName}>{n.name}</span>
                  <span className={natStyles.plusStat} style={{ color: n.plus ? '#4fc3f7' : '#4a5568' }}>
                    {n.plus ? STAT_LABELS[n.plus] : '='}
                  </span>
                  <span className={natStyles.minusStat} style={{ color: n.minus ? '#f87171' : '#4a5568' }}>
                    {n.minus ? STAT_LABELS[n.minus] : '='}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* EV spread recommendation */}
        {bestNature && hasInput && (
          <div className={styles.resultCard}>
            <h2 className={styles.cardTitle} style={{ color: '#4fc3f7', marginBottom: '16px' }}>
              Recommended: {bestNature.name}
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '16px' }}>
              {bestNature.plus ? `+10% ${STAT_LABELS[bestNature.plus]}, -10% ${STAT_LABELS[bestNature.minus!]}` : 'Neutral (no stat modification)'}
            </p>
            <h3 className={styles.cardTitle} style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Suggested EV Spread (31 IVs)</h3>
            <div className={natStyles.evGrid}>
              {STAT_KEYS.map(stat => {
                if (!desiredStats[stat] || !baseStats[stat]) return null;
                const target = parseInt(desiredStats[stat]);
                const base = parseInt(baseStats[stat]);
                const natureMod = bestNature.plus === stat ? 1.1 : (bestNature.minus === stat ? 0.9 : 1.0);
                const ev = calcRequiredEV(base, stat, target, lvl, 31, natureMod);
                const actual = calcFinalStat(base, stat, lvl, ev, 31, natureMod);
                return (
                  <div key={stat} className={natStyles.evBox}>
                    <div className={natStyles.evStat}>{STAT_LABELS[stat]}</div>
                    <div className={natStyles.evValue}>{ev} EVs</div>
                    <div className={natStyles.evActual}>→ {actual}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
