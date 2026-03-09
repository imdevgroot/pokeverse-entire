'use client';

import Link from 'next/link';
import { TYPE_COLORS } from '@/lib/types';
import styles from './SEOPokemonPage.module.css';

interface PokemonCard {
  id: number;
  name: string;
  types: string[];
  sprite: string;
}

export default function SEOPokemonGrid({ pokemon }: { pokemon: PokemonCard[] }) {
  return (
    <div className={styles.grid}>
      {pokemon.map(p => {
        const primaryType = p.types[0] ?? 'normal';
        return (
          <Link key={p.id} href={`/pokemon/${p.id}`} className={styles.card} style={{ '--typeColor': TYPE_COLORS[primaryType] ?? '#A8A878' } as React.CSSProperties}>
            <div className={styles.cardNum}>#{String(p.id).padStart(4, '0')}</div>
            <div className={styles.spriteWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.sprite} alt={p.name} width={96} height={96} loading="lazy" />
            </div>
            <div className={styles.cardName}>{p.name.replace(/-/g, ' ')}</div>
            <div className={styles.cardTypes}>
              {p.types.map(t => (
                <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? '#888' }}>{t}</span>
              ))}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
