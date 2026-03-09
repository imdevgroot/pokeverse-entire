'use client';

import { useAudio } from '@/context/AudioContext';

const SpeakerIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
  </svg>
);

const MutedIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
);

interface Props {
  pokemonId: number;
  size?: 'sm' | 'md';
}

export default function CryButton({ pokemonId, size = 'sm' }: Props) {
  const { muted, playPokemonCry } = useAudio();
  const iconSize = size === 'md' ? 16 : 13;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        playPokemonCry(pokemonId);
      }}
      title={muted ? 'Sound muted' : 'Play cry'}
      aria-label="Play Pokémon cry"
      style={{
        background: 'rgba(79, 195, 247, 0.06)',
        border: '1px solid var(--border)',
        cursor: 'pointer',
        padding: size === 'md' ? '7px 14px' : '4px 8px',
        borderRadius: '6px',
        transition: 'all 0.2s',
        opacity: muted ? 0.45 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        color: 'var(--text-secondary)',
        fontFamily: 'var(--font-body, DM Sans, sans-serif)',
        fontSize: size === 'md' ? '0.8rem' : '0.7rem',
        fontWeight: 500,
        lineHeight: 1,
      }}
      onMouseEnter={(e) => {
        const btn = e.currentTarget as HTMLButtonElement;
        btn.style.borderColor = 'var(--accent)';
        btn.style.color = 'var(--accent)';
        btn.style.background = 'rgba(79, 195, 247, 0.12)';
      }}
      onMouseLeave={(e) => {
        const btn = e.currentTarget as HTMLButtonElement;
        btn.style.borderColor = 'var(--border)';
        btn.style.color = 'var(--text-secondary)';
        btn.style.background = 'rgba(79, 195, 247, 0.06)';
      }}
    >
      {muted ? <MutedIcon size={iconSize} /> : <SpeakerIcon size={iconSize} />}
      {size === 'md' && <span>Cry</span>}
    </button>
  );
}
