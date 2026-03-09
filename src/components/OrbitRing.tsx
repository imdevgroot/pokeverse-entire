'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC',
};

function TodaysPokemon() {
  const potdId = Math.floor(Date.now() / 86400000) % 1025 + 1;
  const [data, setData] = useState<{ name: string; types: string[] } | null>(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${potdId}`)
      .then(r => r.json())
      .then(d => {
        setData({
          name: d.name,
          types: d.types.map((t: { type: { name: string } }) => t.type.name),
        });
      })
      .catch(() => {});
  }, [potdId]);

  if (!data) return null;

  return (
    <Link href={`/pokemon/${potdId}`} style={{ textDecoration: 'none' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'rgba(13,18,53,0.8)',
        border: '1px solid rgba(79,195,247,0.25)',
        borderRadius: 12, padding: '10px 16px',
        cursor: 'pointer', transition: 'border-color 0.2s',
        marginTop: 8, zIndex: 1,
      }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(79,195,247,0.6)')}
        onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(79,195,247,0.25)')}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${potdId}.png`}
          alt={data.name}
          width={56} height={56}
          style={{ objectFit: 'contain', flexShrink: 0 }}
        />
        <div>
          <div style={{ fontFamily: 'var(--font-body, "DM Sans", sans-serif)', fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', color: '#4fc3f7', textTransform: 'uppercase', marginBottom: 3 }}>
            ⭐ Today&apos;s Pokémon
          </div>
          <div style={{ fontFamily: 'var(--font-display, "Rajdhani", sans-serif)', fontSize: 17, fontWeight: 700, color: '#e8edf5', textTransform: 'capitalize', lineHeight: 1 }}>
            {data.name.replace(/-/g, ' ')}
          </div>
          <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
            {data.types.map(t => (
              <span key={t} style={{
                background: TYPE_COLORS[t] ?? '#888', color: '#fff',
                borderRadius: 20, padding: '1px 8px', fontSize: 10, fontWeight: 700, textTransform: 'capitalize',
              }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ marginLeft: 'auto', color: '#4fc3f7', fontSize: 18 }}>→</div>
      </div>
    </Link>
  );
}

const POKEMON_NAMES: Record<number, string> = {
  1: 'Bulbasaur', 2: 'Ivysaur', 3: 'Venusaur', 4: 'Charmander', 5: 'Charmeleon',
  6: 'Charizard', 7: 'Squirtle', 8: 'Wartortle', 9: 'Blastoise', 10: 'Caterpie',
  11: 'Metapod', 12: 'Butterfree', 13: 'Weedle', 14: 'Kakuna', 15: 'Beedrill',
  16: 'Pidgey', 17: 'Pidgeotto', 18: 'Pidgeot', 19: 'Rattata', 20: 'Raticate',
  21: 'Spearow', 22: 'Fearow', 23: 'Ekans', 24: 'Arbok', 25: 'Pikachu',
  26: 'Raichu', 27: 'Sandshrew', 28: 'Sandslash', 29: 'Nidoran♀', 30: 'Nidorina',
  31: 'Nidoqueen', 32: 'Nidoran♂', 33: 'Nidorino', 34: 'Nidoking', 35: 'Clefairy',
  36: 'Clefable', 37: 'Vulpix', 38: 'Ninetales', 39: 'Jigglypuff', 40: 'Wigglytuff',
  41: 'Zubat', 42: 'Golbat', 43: 'Oddish', 44: 'Gloom', 45: 'Vileplume',
  46: 'Paras', 47: 'Parasect', 48: 'Venonat', 49: 'Venomoth', 50: 'Diglett',
  51: 'Dugtrio', 52: 'Meowth', 53: 'Persian', 54: 'Psyduck', 55: 'Golduck',
  56: 'Mankey', 57: 'Primeape', 58: 'Growlithe', 59: 'Arcanine', 60: 'Poliwag',
  61: 'Poliwhirl', 62: 'Poliwrath', 63: 'Abra', 64: 'Kadabra', 65: 'Alakazam',
  66: 'Machop', 67: 'Machoke', 68: 'Machamp', 69: 'Bellsprout', 70: 'Weepinbell',
  71: 'Victreebel', 72: 'Tentacool', 73: 'Tentacruel', 74: 'Geodude', 75: 'Graveler',
  76: 'Golem', 77: 'Ponyta', 78: 'Rapidash', 79: 'Slowpoke', 80: 'Slowbro',
  81: 'Magnemite', 82: 'Magneton', 83: "Farfetch'd", 84: 'Doduo', 85: 'Dodrio',
  86: 'Seel', 87: 'Dewgong', 88: 'Grimer', 89: 'Muk', 90: 'Shellder',
  91: 'Cloyster', 92: 'Gastly', 93: 'Haunter', 94: 'Gengar', 95: 'Onix',
  96: 'Drowzee', 97: 'Hypno', 98: 'Krabby', 99: 'Kingler', 100: 'Voltorb',
  101: 'Electrode', 102: 'Exeggcute', 103: 'Exeggutor', 104: 'Cubone', 105: 'Marowak',
  106: 'Hitmonlee', 107: 'Hitmonchan', 108: 'Lickitung', 109: 'Koffing', 110: 'Weezing',
  111: 'Rhyhorn', 112: 'Rhydon', 113: 'Chansey', 114: 'Tangela', 115: 'Kangaskhan',
  116: 'Horsea', 117: 'Seadra', 118: 'Goldeen', 119: 'Seaking', 120: 'Staryu',
  121: 'Starmie', 122: 'Mr. Mime', 123: 'Scyther', 124: 'Jynx', 125: 'Electabuzz',
  126: 'Magmar', 127: 'Pinsir', 128: 'Tauros', 129: 'Magikarp', 130: 'Gyarados',
  131: 'Lapras', 132: 'Ditto', 133: 'Eevee', 134: 'Vaporeon', 135: 'Jolteon',
  136: 'Flareon', 137: 'Porygon', 138: 'Omanyte', 139: 'Omastar', 140: 'Kabuto',
  141: 'Kabutops', 142: 'Aerodactyl', 143: 'Snorlax', 144: 'Articuno', 145: 'Zapdos',
  146: 'Moltres', 147: 'Dratini', 148: 'Dragonair', 149: 'Dragonite', 150: 'Mewtwo',
  151: 'Mew',
};

function StarField() {
  const [stars, setStars] = useState<Array<{ x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const generated = Array.from({ length: 220 }, () => {
      const r = Math.random();
      const size = r < 0.45 ? 1 : r < 0.75 ? 1.5 : 2;
      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        size,
        delay: Math.random() * 4,
      };
    });
    setStars(generated);
  }, []);

  return (
    <div
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
      aria-hidden="true"
    >
      {stars.map((star, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.85)',
            animationName: 'twinkle',
            animationDuration: `${2.5 + Math.random() * 2}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function OrbitRing() {
  const [pokemonIds, setPokemonIds] = useState<number[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const ids: number[] = [];
    while (ids.length < 8) {
      const id = Math.floor(Math.random() * 151) + 1;
      if (!ids.includes(id)) ids.push(id);
    }
    setPokemonIds(ids);
  }, []);

  // Responsive sizes
  const ringSize = isMobile ? 280 : 500;
  const translateX = isMobile ? 140 : 250;
  const spriteSize = isMobile ? 48 : 72;
  const spriteHalf = spriteSize / 2;

  return (
    <>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.95; }
        }
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes counterOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes landingFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes ringPulse {
          0%, 100% { box-shadow: 0 0 60px rgba(79,195,247,0.15), inset 0 0 60px rgba(79,195,247,0.05); }
          50% { box-shadow: 0 0 100px rgba(79,195,247,0.32), inset 0 0 90px rgba(79,195,247,0.12); }
        }
        @keyframes ringCtaPulse {
          0%, 100% { transform: scale(1.0); }
          50% { transform: scale(1.04); }
        }
        .orbit-sprite-wrapper { transition: transform 0.2s; }
        .orbit-sprite-wrapper:hover .orbit-sprite-img { transform: scale(1.3); }
        .orbit-sprite-wrapper:hover .orbit-sprite-tooltip { opacity: 1; transform: translateX(-50%) translateY(-4px); }
        .orbit-sprite-img { transition: transform 0.2s; }
        .orbit-sprite-tooltip {
          position: absolute;
          bottom: calc(100% + 4px);
          left: 50%;
          transform: translateX(-50%) translateY(0);
          background: rgba(8,11,18,0.92);
          border: 1px solid rgba(79,195,247,0.3);
          color: #e8edf5;
          font-family: var(--font-body, 'DM Sans', sans-serif);
          font-size: 10px;
          white-space: nowrap;
          padding: 3px 8px;
          border-radius: 4px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.2s, transform 0.2s;
        }
        .cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #4fc3f7;
          color: #05071a;
          font-family: var(--font-display, 'Rajdhani', sans-serif);
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 0.1em;
          padding: 10px 20px;
          border-radius: 6px;
          text-decoration: none;
          box-shadow: 0 0 20px rgba(79,195,247,0.4);
          animation: ringCtaPulse 2s ease-in-out infinite;
          transition: filter 0.2s, transform 0.2s;
          white-space: nowrap;
        }
        .cta-btn:hover { filter: brightness(1.1); transform: scale(1.03); animation-play-state: paused; }
        .secondary-pill {
          display: inline-flex;
          align-items: center;
          padding: 6px 16px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #6a7a8a;
          font-family: var(--font-body, 'DM Sans', sans-serif);
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          white-space: nowrap;
          min-height: 36px;
        }
        .secondary-pill:hover { color: #a8b8c8; border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.08); }
      `}</style>

      <div
        style={{
          position: 'relative',
          minHeight: '100vh',
          background: '#05071a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          animation: 'landingFadeIn 0.8s ease both',
          padding: '40px 16px 80px',
          backgroundImage: `
            repeating-linear-gradient(0deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 1px, transparent 1px, transparent 40px),
            repeating-linear-gradient(90deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 1px, transparent 1px, transparent 40px)
          `,
        }}
      >
        <StarField />

        <p style={{
          fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
          fontWeight: 500,
          fontSize: '11px',
          letterSpacing: '0.25em',
          color: '#5a6a7a',
          textTransform: 'uppercase',
          marginBottom: '10px',
          zIndex: 1,
        }}>WELCOME TO</p>

        <h1 style={{
          fontFamily: 'var(--font-display, "Rajdhani", sans-serif)',
          fontWeight: 700,
          fontSize: isMobile ? '52px' : '80px',
          color: '#e8edf5',
          letterSpacing: '-0.04em',
          marginBottom: '4px',
          zIndex: 1,
          lineHeight: 1,
        }}>PokéDex</h1>

        <p style={{
          fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
          fontWeight: 400,
          fontSize: isMobile ? '12px' : '14px',
          color: '#5a6a7a',
          marginBottom: '28px',
          zIndex: 1,
          textAlign: 'center',
          letterSpacing: '0.04em',
        }}>1,025 Pokémon · 18 Types · Every Game</p>

        {/* Orbit Ring */}
        <div
          style={{
            position: 'relative',
            width: `${ringSize}px`,
            height: `${ringSize}px`,
            zIndex: 1,
            marginBottom: '32px',
            flexShrink: 0,
          }}
        >
          {/* Orbiting wrapper */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              animation: 'orbit 22s linear infinite',
            }}
          >
            {pokemonIds.map((id, i) => {
              const angle = i * 45;
              return (
                <div
                  key={id}
                  className="orbit-sprite-wrapper"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    marginTop: `-${spriteHalf}px`,
                    marginLeft: `-${spriteHalf}px`,
                    transform: `rotate(${angle}deg) translateX(${translateX}px) rotate(-${angle}deg)`,
                  }}
                >
                  <div style={{ position: 'relative', animation: 'counterOrbit 22s linear infinite' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                      alt={POKEMON_NAMES[id] ?? `Pokémon #${id}`}
                      className="orbit-sprite-img"
                      onError={(e) => { e.currentTarget.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png'; }}
                      style={{
                        width: `${spriteSize}px`,
                        height: `${spriteSize}px`,
                        imageRendering: 'pixelated',
                        filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.5)) drop-shadow(0 0 14px rgba(255,255,255,0.25))',
                      }}
                    />
                    <div className="orbit-sprite-tooltip">{POKEMON_NAMES[id] ?? `#${id}`}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ring itself */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '2px solid rgba(79,195,247,0.3)',
              animation: 'ringPulse 3s ease-in-out infinite',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <Link href="/pokedex" className="cta-btn" style={{ pointerEvents: 'auto', fontSize: isMobile ? '12px' : '14px', padding: isMobile ? '8px 16px' : '10px 20px' }}>
              Explore the Pokédex
            </Link>
          </div>
        </div>

        {/* Secondary links */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginTop: '16px',
          zIndex: 1,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <Link href="/moves" className="secondary-pill">Moves Database</Link>
          <Link href="/items" className="secondary-pill">Items Database</Link>
          <a href="https://pokemon-team-nupeeks.vercel.app" className="secondary-pill" target="_blank" rel="noopener noreferrer">Team Builder ↗</a>
        </div>

        {/* Today's Pokémon */}
        <div style={{ width: '100%', maxWidth: 340, zIndex: 1, marginTop: 12 }}>
          <TodaysPokemon />
        </div>

        <p style={{
          position: 'absolute',
          bottom: '20px',
          fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
          fontWeight: 400,
          fontSize: '11px',
          color: '#2a3a4a',
          zIndex: 1,
          textAlign: 'center',
          padding: '0 16px',
        }}>Built with PokéAPI · Not affiliated with Nintendo or Game Freak</p>
      </div>
    </>
  );
}
