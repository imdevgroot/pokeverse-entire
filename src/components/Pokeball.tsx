import styles from './Pokeball.module.css';

// Featured Pokemon for the spotlight showcase
// Using official artwork URLs from PokeAPI sprites CDN
const FEATURED = [
  { id: 6,   name: 'Charizard',  types: ['fire', 'flying'] },
  { id: 25,  name: 'Pikachu',    types: ['electric'] },
  { id: 150, name: 'Mewtwo',     types: ['psychic'] },
  { id: 94,  name: 'Gengar',     types: ['ghost', 'poison'] },
  { id: 149, name: 'Dragonite',  types: ['dragon', 'flying'] },
  { id: 384, name: 'Rayquaza',   types: ['dragon', 'flying'] },
];

const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC',
};

export default function Pokeball() {
  return (
    <section className={styles.hero}>
      <div className={styles.particleGrid} aria-hidden="true" />

      {/* Left Side */}
      <div className={styles.left}>
        <h1 className={styles.title}>POKÉDEX</h1>
        <div className={styles.separator} aria-hidden="true" />
        <p className={styles.subtitle}>
          Complete database for all 1,025 Pokémon, every form, every game.
        </p>
        <div className={styles.statsBar}>
          <span>1,025 Pokémon</span>
          <span className={styles.dot}>·</span>
          <span>10,000+ Forms</span>
          <span className={styles.dot}>·</span>
          <span>18 Types</span>
        </div>
      </div>

      {/* Right Side — Spotlight showcase */}
      <div className={styles.right} aria-hidden="true">
        <div className={styles.spotlight}>
          {FEATURED.map((p, i) => (
            <div
              key={p.id}
              className={styles.spotlightItem}
              style={{ animationDelay: `${i * 3}s` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`}
                alt={p.name}
                className={styles.spotlightSprite}
                loading="lazy"
              />
              <div className={styles.spotlightName}>{p.name}</div>
              <div className={styles.spotlightTypes}>
                {p.types.map((t) => (
                  <span
                    key={t}
                    className={styles.spotlightType}
                    style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.chevron} />
        <div className={styles.chevron} />
      </div>
    </section>
  );
}
