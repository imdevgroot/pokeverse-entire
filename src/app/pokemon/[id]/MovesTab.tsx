'use client';

import { useState, useEffect, useCallback } from 'react';
import { TYPE_COLORS } from '@/lib/types';
import styles from './movesTab.module.css';

interface MoveEntry {
  name: string;
  learnMethod: string;
  level: number;
  type: string;
  category: string;
  power: number | null;
  accuracy: number | null;
  pp: number | null;
  effect: string;
  description: string;
}

const VERSION_GROUPS = [
  { value: 'scarlet-violet', label: 'Scarlet/Violet' },
  { value: 'sword-shield', label: 'Sword/Shield' },
  { value: 'sun-moon', label: 'Sun/Moon' },
  { value: 'ultra-sun-ultra-moon', label: 'Ultra Sun/Moon' },
  { value: 'x-y', label: 'X/Y' },
  { value: 'omega-ruby-alpha-sapphire', label: 'OmegaRuby/AlphaSapphire' },
  { value: 'black-2-white-2', label: 'Black 2/White 2' },
  { value: 'black-white', label: 'Black/White' },
  { value: 'heartgold-soulsilver', label: 'HeartGold/SoulSilver' },
  { value: 'diamond-pearl', label: 'Diamond/Pearl' },
  { value: 'platinum', label: 'Platinum' },
  { value: 'firered-leafgreen', label: 'FireRed/LeafGreen' },
  { value: 'ruby-sapphire', label: 'Ruby/Sapphire' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'gold-silver', label: 'Gold/Silver' },
  { value: 'crystal', label: 'Crystal' },
  { value: 'red-blue', label: 'Red/Blue' },
  { value: 'yellow', label: 'Yellow' },
];

const METHOD_TABS = [
  { key: 'level-up', label: 'Level Up' },
  { key: 'machine', label: 'TM/HM/TR' },
  { key: 'egg', label: 'Egg Moves' },
  { key: 'tutor', label: 'Tutor' },
];

const CATEGORY_ICONS: Record<string, string> = {
  physical: '⚔️',
  special: '✨',
  status: '○',
};

interface Props {
  pokemonId: number;
}

export default function MovesTab({ pokemonId }: Props) {
  const [version, setVersion] = useState('scarlet-violet');
  const [movesCache, setMovesCache] = useState<Record<string, MoveEntry[]>>({});
  const [loading, setLoading] = useState(false);
  const [activeMethod, setActiveMethod] = useState('level-up');
  const [expandedMove, setExpandedMove] = useState<string | null>(null);

  const moves = movesCache[version] ?? [];

  const fetchMoves = useCallback(async (ver: string) => {
    if (movesCache[ver]) return; // already cached — moves derived above
    setLoading(true);
    try {
      const res = await fetch(`/api/pokemon-moves?id=${pokemonId}&version=${ver}`);
      const data = await res.json();
      setMovesCache((prev) => ({ ...prev, [ver]: data.moves ?? [] }));
    } catch {}
    setLoading(false);
  }, [pokemonId, movesCache]);

  useEffect(() => {
    fetchMoves(version);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version, pokemonId]);

  const grouped = moves.reduce<Record<string, MoveEntry[]>>((acc, m) => {
    if (!acc[m.learnMethod]) acc[m.learnMethod] = [];
    acc[m.learnMethod].push(m);
    return acc;
  }, {});

  const availableMethods = METHOD_TABS.filter((mt) => grouped[mt.key]?.length > 0);
  const currentMethod = availableMethods.find((m) => m.key === activeMethod)?.key ?? availableMethods[0]?.key ?? '';
  const currentMoves = grouped[currentMethod] ?? [];

  const sortedMoves = [...currentMoves].sort((a, b) => {
    if (currentMethod === 'level-up') return a.level - b.level || a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name);
  });

  return (
    <div className={styles.movesTab}>
      <div className={styles.versionRow}>
        <label className={styles.versionLabel}>Game Version:</label>
        <select
          value={version}
          onChange={(e) => { setVersion(e.target.value); setActiveMethod('level-up'); }}
          className={styles.versionSelect}
        >
          {VERSION_GROUPS.map((v) => (
            <option key={v.value} value={v.value}>{v.label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.loadingDots}><span /><span /><span /></div>
        </div>
      ) : (
        <>
          {availableMethods.length > 0 ? (
            <>
              <div className={styles.methodTabs}>
                {availableMethods.map((mt) => (
                  <button
                    key={mt.key}
                    className={`${styles.methodTab} ${currentMethod === mt.key ? styles.active : ''}`}
                    onClick={() => setActiveMethod(mt.key)}
                  >
                    {mt.label}
                    <span className={styles.count}>{grouped[mt.key].length}</span>
                  </button>
                ))}
              </div>

              <div className={styles.moveTable}>
                <div className={styles.tableHeader}>
                  {currentMethod === 'level-up' && <span>Lv</span>}
                  <span>Move</span>
                  <span>Type</span>
                  <span>Cat</span>
                  <span>Pwr</span>
                  <span>Acc</span>
                  <span>PP</span>
                </div>
                {sortedMoves.map((move) => (
                  <div key={move.name}>
                    <div
                      className={`${styles.moveRow} ${expandedMove === move.name ? styles.expanded : ''}`}
                      onClick={() => setExpandedMove(expandedMove === move.name ? null : move.name)}
                    >
                      {currentMethod === 'level-up' && (
                        <span className={styles.level}>
                          {move.level > 0 ? move.level : '—'}
                        </span>
                      )}
                      <span className={styles.moveName}>
                        {move.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                      </span>
                      <span>
                        {move.type && (
                          <span
                            className={styles.typeBadge}
                            style={{ background: TYPE_COLORS[move.type] ?? '#A8A878' }}
                          >
                            {move.type}
                          </span>
                        )}
                      </span>
                      <span className={styles.catIcon} title={move.category}>
                        {CATEGORY_ICONS[move.category] ?? '?'}
                      </span>
                      <span className={styles.stat}>{move.power ?? '—'}</span>
                      <span className={styles.stat}>{move.accuracy ?? '—'}</span>
                      <span className={styles.stat}>{move.pp ?? '—'}</span>
                    </div>
                    {expandedMove === move.name && (
                      <div className={styles.moveExpand}>
                        {move.effect && <p>{move.effect.replace(/\$effect_chance/g, '').trim()}</p>}
                        {move.description && <p className={styles.moveDesc}>{move.description}</p>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className={styles.noMoves}>
              No move data available for this game version.
              <br />
              <span className={styles.noMovesSub}>Try selecting a different game version above.</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
