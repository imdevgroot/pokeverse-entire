'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAudio } from '@/context/AudioContext';
import { useState, useEffect, useRef } from 'react';
import { TYPE_COLORS } from '@/lib/types';
import styles from './GlobalNav.module.css';

const SpeakerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
  </svg>
);

const MutedIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const DiceIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="3" ry="3"/>
    <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="8" cy="16" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
  </svg>
);

interface RecentPokemon {
  id: number;
  name: string;
  sprite: string;
  type: string;
}

export default function GlobalNav() {
  const { muted, toggleMute } = useAudio();
  const pathname = usePathname();
  const router = useRouter();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [recentOpen, setRecentOpen] = useState(false);
  const [recentList, setRecentList] = useState<RecentPokemon[]>([]);
  const toolsRef = useRef<HTMLDivElement>(null);
  const recentRef = useRef<HTMLDivElement>(null);

  // Load recently viewed from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('recentlyViewed');
      if (saved) setRecentList(JSON.parse(saved));
    } catch {}
  }, [recentOpen]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) setToolsOpen(false);
      if (recentRef.current && !recentRef.current.contains(e.target as Node)) setRecentOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (pathname === '/') return null;

  const isToolsActive = pathname.startsWith('/tools') || pathname === '/speed-tiers' || pathname === '/type-chart' || pathname === '/size-chart';
  const isTcgActive = pathname.startsWith('/tcg');

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoText}>DEX</span>
          <span className={styles.logoVersion}>v2</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="/pokedex" className={`${styles.navLink} ${pathname === '/pokedex' || pathname.startsWith('/pokemon') ? styles.active : ''}`}>
            Pokémon
          </Link>
          <Link href="/moves" className={`${styles.navLink} ${pathname === '/moves' ? styles.active : ''}`}>
            Moves
          </Link>
          <Link href="/items" className={`${styles.navLink} ${pathname === '/items' ? styles.active : ''}`}>
            Items
          </Link>
          <Link href="/abilities" className={`${styles.navLink} ${pathname === '/abilities' ? styles.active : ''}`}>
            Abilities
          </Link>
          <Link href="/favorites" className={`${styles.navLink} ${pathname === '/favorites' ? styles.active : ''}`}>
            Favorites
          </Link>
          <Link href="/tcg/sets" className={`${styles.navLink} ${isTcgActive ? styles.active : ''}`}>
            TCG Sets
          </Link>

          {/* Tools dropdown */}
          <div className={styles.dropdown} ref={toolsRef}>
            <button
              className={`${styles.navLink} ${styles.dropdownBtn} ${isToolsActive ? styles.active : ''}`}
              onClick={() => setToolsOpen((p) => !p)}
              onKeyDown={(e) => { if (e.key === 'Escape') setToolsOpen(false); }}
              aria-haspopup="true"
              aria-expanded={toolsOpen}
            >
              Tools <ChevronIcon />
            </button>
            {toolsOpen && (
              <div
                className={styles.dropdownMenu}
                role="menu"
                onKeyDown={(e) => { if (e.key === 'Escape') setToolsOpen(false); }}
              >
                <Link href="/tools/damage" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  ⚔️ Damage Calculator
                </Link>
                <Link href="/tools/natures" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  🌿 Natures Calculator
                </Link>
                <Link href="/tools/shiny" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  ✨ Shiny Calculator
                </Link>
                <Link href="/speed-tiers" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  ⚡ Speed Tiers
                </Link>
                <Link href="/type-chart" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  🗺️ Type Chart
                </Link>
                <Link href="/size-chart" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  📏 Size Comparison
                </Link>
                <Link href="/tools/team-weakness" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  🛡️ Team Weakness
                </Link>
                <Link href="/tcg/sets" className={styles.dropdownItem} onClick={() => setToolsOpen(false)} role="menuitem" tabIndex={0}>
                  🃏 TCG Sets
                </Link>
              </div>
            )}
          </div>

          {/* Recent dropdown */}
          <div className={styles.dropdown} ref={recentRef}>
            <button
              className={`${styles.navLink} ${styles.dropdownBtn}`}
              onClick={() => setRecentOpen((p) => !p)}
            >
              <ClockIcon /> Recent
            </button>
            {recentOpen && (
              <div className={styles.dropdownMenu} style={{ minWidth: '220px' }}>
                {recentList.length === 0 ? (
                  <div className={styles.dropdownEmpty}>No recent Pokémon</div>
                ) : (
                  <>
                    {recentList.map((p) => (
                      <Link
                        key={p.id}
                        href={`/pokemon/${p.id}`}
                        className={styles.recentItem}
                        onClick={() => setRecentOpen(false)}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.sprite} alt={p.name} width={32} height={32} style={{ imageRendering: 'pixelated' }} />
                        <span className={styles.recentName}>{p.name.replace(/-/g, ' ')}</span>
                        <span className={styles.recentTypeBadge} style={{ background: TYPE_COLORS[p.type] ?? '#888' }}>
                          {p.type}
                        </span>
                      </Link>
                    ))}
                    <button
                      className={styles.clearRecent}
                      onClick={() => {
                        localStorage.removeItem('recentlyViewed');
                        setRecentList([]);
                      }}
                    >
                      Clear history
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        <div className={styles.actions}>
          <button
            onClick={() => router.push(`/pokemon/${Math.floor(Math.random() * 1025) + 1}`)}
            className={styles.randomBtn}
            title="Random Pokémon"
            aria-label="Random Pokémon"
          >
            <DiceIcon />
          </button>
          <button
            onClick={toggleMute}
            className={styles.muteBtn}
            title={muted ? 'Unmute sounds' : 'Mute sounds'}
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {muted ? <MutedIcon /> : <SpeakerIcon />}
          </button>
        </div>
      </div>
    </nav>
  );
}
