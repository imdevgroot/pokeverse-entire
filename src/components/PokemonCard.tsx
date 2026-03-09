'use client';

import Link from 'next/link';
import Image from 'next/image';
import { TYPE_COLORS, PokemonListItem } from '@/lib/types';
import { SMOGON_TIERS, TIER_COLORS } from '@/lib/smogon-tiers';
import { useAudio } from '@/context/AudioContext';
import styles from './PokemonCard.module.css';

const SpeakerIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
  </svg>
);

const MutedIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
);

const SwordsIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/>
    <line x1="13" y1="19" x2="19" y2="13"/>
    <line x1="16" y1="22" x2="22" y2="16"/>
    <line x1="3" y1="21" x2="15" y2="9"/>
  </svg>
);

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill={filled ? '#c9a84c' : 'none'} stroke={filled ? '#c9a84c' : 'currentColor'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

interface Props {
  pokemon: PokemonListItem;
  shiny: boolean;
  isFav: boolean;
  onFav: (id: number) => void;
  index: number;
  compareMode?: boolean;
  isInCompare?: boolean;
  onCompare?: (id: number) => void;
}

export default function PokemonCard({ pokemon, shiny, isFav, onFav, index, compareMode, isInCompare, onCompare }: Props) {
  const primaryType = pokemon.types[0] ?? 'normal';
  const typeColor = TYPE_COLORS[primaryType] ?? '#A8A878';
  const sprite = shiny ? pokemon.shinySprite : pokemon.sprite;
  const tier = SMOGON_TIERS[pokemon.id];
  const { playPokemonCry, muted } = useAudio();

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className={`${styles.card} ${isInCompare ? styles.selected : ''}`}
      style={{
        '--typeColor': typeColor,
        '--typeShadow': `${typeColor}55`,
        '--typeGlow': `${typeColor}18`,
        animationDelay: `${(index % 20) * 25}ms`,
      } as React.CSSProperties}
    >
      <div className={styles.topRow}>
        <div className={styles.number}>#{String(pokemon.id).padStart(4, '0')}</div>
        <div className={styles.topActions}>
          {tier && (
            <span
              className={styles.tierBadge}
              style={{ background: TIER_COLORS[tier] ?? '#7a8aa0' }}
            >
              {tier}
            </span>
          )}
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              playPokemonCry(pokemon.id);
            }}
            title={muted ? 'Sound muted' : 'Play cry'}
            aria-label="Play Pokémon cry"
          >
            {muted ? <MutedIcon /> : <SpeakerIcon />}
          </button>
          {onCompare && (
            <button
              className={`${styles.actionBtn} ${isInCompare ? styles.compareActive : ''}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onCompare(pokemon.id);
              }}
              title={isInCompare ? 'Remove from compare' : 'Add to compare'}
              aria-label="Compare"
            >
              <SwordsIcon />
            </button>
          )}
          <button
            className={`${styles.actionBtn} ${isFav ? styles.favActive : ''}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onFav(pokemon.id);
            }}
            title={isFav ? 'Remove from favorites' : 'Add to favorites'}
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <HeartIcon filled={isFav} />
          </button>
        </div>
      </div>

      <div className={styles.spriteWrapper} style={{ background: `radial-gradient(circle at center, ${typeColor}33 0%, ${typeColor}0d 50%, transparent 70%)` }}>
        {sprite ? (
          <Image
            src={sprite}
            alt={`${pokemon.name} sprite`}
            width={110}
            height={110}
            className={styles.sprite}
            unoptimized
            loading="lazy"
          />
        ) : (
          <div className={styles.spritePlaceholder} />
        )}
      </div>

      <div className={styles.name}>{pokemon.name.replace(/-/g, ' ')}</div>

      <div className={styles.types}>
        {pokemon.types.map((type) => (
          <span
            key={type}
            className={styles.typeBadge}
            style={{ background: TYPE_COLORS[type] ?? '#A8A878' }}
          >
            {type}
          </span>
        ))}
      </div>

      <div className={styles.statTotal}>BST {pokemon.baseStatTotal}</div>
    </Link>
  );
}
