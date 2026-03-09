'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import styles from '../tools.module.css';
import shinyStyles from './shiny.module.css';

interface Method {
  label: string;
  value: string;
  rate: number;
  isChain?: boolean;
  chainRates?: { label: string; rate: number }[];
}

const METHODS: Method[] = [
  { label: 'Wild Encounter', value: 'wild', rate: 1/4096 },
  { label: 'Masuda Method (foreign Ditto)', value: 'masuda', rate: 1/683 },
  { label: 'Shiny Charm Only', value: 'charm', rate: 1/1365 },
  { label: 'Shiny Charm + Masuda', value: 'charm-masuda', rate: 1/512 },
  {
    label: 'SOS Chaining (Gen 7)',
    value: 'sos',
    rate: 1/4096,
    isChain: true,
    chainRates: [
      { label: 'Chain 1-10', rate: 1/4096 },
      { label: 'Chain 11-20', rate: 1/1024 },
      { label: 'Chain 21-30', rate: 1/683 },
      { label: 'Chain 31+', rate: 1/315 },
    ],
  },
  {
    label: 'Poké Radar (Gen 4/8)',
    value: 'radar',
    rate: 1/4096,
    isChain: true,
    chainRates: [
      { label: 'Chain 1', rate: 1/4096 },
      { label: 'Chain 10', rate: 1/1024 },
      { label: 'Chain 20', rate: 1/512 },
      { label: 'Chain 30', rate: 1/200 },
      { label: 'Chain 40', rate: 1/99 },
    ],
  },
  {
    label: 'Outbreak (Gen 9)',
    value: 'outbreak',
    rate: 1/1365,
    isChain: true,
    chainRates: [
      { label: 'Base (no charm)', rate: 1/1365 },
      { label: 'With Shiny Charm', rate: 1/819 },
    ],
  },
];

function calcExpected50(rate: number) {
  return Math.ceil(Math.log(0.5) / Math.log(1 - rate));
}
function calcExpected90(rate: number) {
  return Math.ceil(Math.log(0.1) / Math.log(1 - rate));
}
function cumProb(rate: number, n: number) {
  return 1 - Math.pow(1 - rate, n);
}

export default function ShinyClient() {
  const [method, setMethod] = useState('wild');
  const [encounters, setEncounters] = useState('');

  const selected = METHODS.find(m => m.value === method)!;
  const rate = selected.rate;
  const odds = Math.round(1 / rate);
  const pct = (rate * 100).toFixed(4);
  const e50 = calcExpected50(rate);
  const e90 = calcExpected90(rate);
  const tried = parseInt(encounters) || 0;
  const progress = tried > 0 ? Math.min(cumProb(rate, tried) * 100, 100) : 0;

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} /><div className={styles.dotYellow} /><div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>✨ Shiny Rate Calculator</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Shiny Rate Calculator</h1>
          <p className={styles.subtitle}>Calculate your odds of encountering a shiny Pokémon with different methods.</p>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Hunting Method</h2>
          <label className={styles.label}>Select Method</label>
          <select className={styles.select} value={method} onChange={e => setMethod(e.target.value)}>
            {METHODS.map(m => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>

        {/* Chain rates if applicable */}
        {selected.isChain && selected.chainRates && (
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Chain Rates</h2>
            <div className={shinyStyles.chainTable}>
              {selected.chainRates.map(cr => (
                <div key={cr.label} className={shinyStyles.chainRow}>
                  <span className={shinyStyles.chainLabel}>{cr.label}</span>
                  <span className={shinyStyles.chainOdds}>1 in {Math.round(1/cr.rate).toLocaleString()}</span>
                  <span className={shinyStyles.chainPct}>{(cr.rate * 100).toFixed(3)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className={styles.resultCard}>
          <h2 className={styles.cardTitle} style={{ color: '#a78bfa', marginBottom: '20px' }}>✨ Your Odds</h2>
          <div className={shinyStyles.statsGrid}>
            <div className={shinyStyles.statBox}>
              <div className={shinyStyles.statValue}>1 in {odds.toLocaleString()}</div>
              <div className={shinyStyles.statLabel}>Base Odds</div>
            </div>
            <div className={shinyStyles.statBox}>
              <div className={shinyStyles.statValue}>{pct}%</div>
              <div className={shinyStyles.statLabel}>Percentage</div>
            </div>
            <div className={shinyStyles.statBox}>
              <div className={shinyStyles.statValue}>{e50.toLocaleString()}</div>
              <div className={shinyStyles.statLabel}>Encounters for 50%</div>
            </div>
            <div className={shinyStyles.statBox}>
              <div className={shinyStyles.statValue}>{e90.toLocaleString()}</div>
              <div className={shinyStyles.statLabel}>Encounters for 90%</div>
            </div>
          </div>
        </div>

        {/* Progress tracker */}
        <div className={styles.card} style={{ marginTop: '20px' }}>
          <h2 className={styles.cardTitle}>Progress Tracker</h2>
          <label className={styles.label}>Encounters Tried</label>
          <input
            type="number"
            className={styles.input}
            placeholder="Enter number of encounters..."
            value={encounters}
            onChange={e => setEncounters(e.target.value)}
            min="0"
          />
          {tried > 0 && (
            <div style={{ marginTop: '16px' }}>
              <div className={shinyStyles.progressLabel}>
                Cumulative probability: <strong>{progress.toFixed(2)}%</strong>
                {tried >= e50 ? ' 🎉 Above 50%!' : ''}
              </div>
              <div className={shinyStyles.progressBar}>
                <div
                  className={shinyStyles.progressFill}
                  style={{
                    width: `${progress}%`,
                    background: progress >= 90 ? '#22c55e' : progress >= 50 ? '#4fc3f7' : '#a78bfa',
                  }}
                />
              </div>
              <div className={shinyStyles.progressHint}>
                {tried < e50
                  ? `${(e50 - tried).toLocaleString()} more encounters until 50% probability`
                  : tried < e90
                  ? `${(e90 - tried).toLocaleString()} more encounters until 90% probability`
                  : 'You\'ve exceeded 90% probability — keep hunting!'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
