'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './MobileNav.module.css';

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const GridIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const ToolsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

export default function MobileNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  if (pathname === '/') return null;

  const isTools = pathname.startsWith('/tools') || pathname === '/speed-tiers' || pathname === '/type-chart' || pathname === '/size-chart';

  return (
    <>
      {/* More drawer */}
      {moreOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 998, background: 'rgba(0,0,0,0.6)' }}
          onClick={() => setMoreOpen(false)}
        >
          <div
            style={{
              position: 'absolute', bottom: 64, left: 0, right: 0,
              background: '#0d1320', borderTop: '1px solid rgba(255,255,255,0.12)',
              padding: '16px 0 8px', zIndex: 999,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ padding: '4px 16px 8px', fontSize: 10, fontWeight: 700, color: '#4a5a6a', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Main</div>
            {[
              { href: '/pokedex', label: '🏠 Pokédex' },
              { href: '/abilities', label: '✨ Abilities' },
              { href: '/moves', label: '⚔️ Moves' },
              { href: '/items', label: '🎒 Items' },
            ].map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMoreOpen(false)}
                style={{ display: 'block', padding: '10px 20px', color: pathname === l.href ? '#4fc3f7' : '#e8edf5', fontSize: 14, textDecoration: 'none', fontWeight: pathname === l.href ? 700 : 400 }}>
                {l.label}
              </Link>
            ))}
            <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', margin: '8px 0' }} />
            <div style={{ padding: '4px 16px 8px', fontSize: 10, fontWeight: 700, color: '#4a5a6a', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Tools</div>
            {[
              { href: '/tools/damage', label: '⚔️ Damage Calc' },
              { href: '/tools/natures', label: '🌿 Natures' },
              { href: '/tools/shiny', label: '✨ Shiny Calc' },
              { href: '/speed-tiers', label: '⚡ Speed Tiers' },
              { href: '/type-chart', label: '🗺️ Type Chart' },
              { href: '/size-chart', label: '📏 Size Chart' },
              { href: '/tools/team-weakness', label: '🛡️ Team Weakness' },
              { href: '/tcg/sets', label: '🃏 TCG Sets' },
            ].map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMoreOpen(false)}
                style={{ display: 'block', padding: '10px 20px', color: pathname === l.href ? '#4fc3f7' : '#e8edf5', fontSize: 14, textDecoration: 'none', fontWeight: pathname === l.href ? 700 : 400 }}>
                {l.label}
              </Link>
            ))}
            <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', margin: '8px 0' }} />
            <div style={{ padding: '4px 16px 8px', fontSize: 10, fontWeight: 700, color: '#4a5a6a', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Personal</div>
            {[
              { href: '/favorites', label: '❤️ Favorites' },
              { href: '/compare', label: '⚡ Compare' },
            ].map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMoreOpen(false)}
                style={{ display: 'block', padding: '10px 20px', color: pathname === l.href ? '#4fc3f7' : '#e8edf5', fontSize: 14, textDecoration: 'none', fontWeight: pathname === l.href ? 700 : 400 }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <nav className={styles.nav}>
        <Link href="/pokedex" className={`${styles.item} ${pathname === '/pokedex' ? styles.active : ''}`}>
          <span className={styles.icon}><HomeIcon /></span>
          <span className={styles.label}>Home</span>
        </Link>
        <Link href="/abilities" className={`${styles.item} ${pathname === '/abilities' ? styles.active : ''}`}>
          <span className={styles.icon}><SearchIcon /></span>
          <span className={styles.label}>Abilities</span>
        </Link>
        <Link href="/favorites" className={`${styles.item} ${pathname === '/favorites' ? styles.active : ''}`}>
          <span className={styles.icon}><HeartIcon /></span>
          <span className={styles.label}>Favs</span>
        </Link>
        <Link href="/moves" className={`${styles.item} ${pathname === '/moves' ? styles.active : ''}`}>
          <span className={styles.icon}><GridIcon /></span>
          <span className={styles.label}>Moves</span>
        </Link>
        <button
          className={`${styles.item} ${isTools || moreOpen ? styles.active : ''}`}
          onClick={() => setMoreOpen(o => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <span className={styles.icon}><ToolsIcon /></span>
          <span className={styles.label}>More</span>
        </button>
      </nav>
    </>
  );
}
