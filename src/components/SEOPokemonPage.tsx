import Link from 'next/link';
import styles from './SEOPokemonPage.module.css';
import SEOPokemonGrid from './SEOPokemonGrid';

interface PokemonCard {
  id: number;
  name: string;
  types: string[];
  sprite: string;
}

interface SEOPokemonPageProps {
  title: string;
  description: string;
  breadcrumb: string;
  seeAlso?: { label: string; href: string }[];
  ids?: number[];
  fetchType?: string;
}

async function fetchPokemonData(ids: number[]): Promise<PokemonCard[]> {
  const chunks: number[][] = [];
  for (let i = 0; i < ids.length; i += 50) chunks.push(ids.slice(i, i + 50));
  const results: PokemonCard[] = [];
  for (const chunk of chunks) {
    try {
      const base = process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000';
      const res = await fetch(`${base}/api/pokemon-list?ids=${chunk.join(',')}`, {
        next: { revalidate: 86400 },
      });
      const data = await res.json();
      const list = data.pokemon ?? data;
      results.push(...list.map((p: any) => ({
        id: p.id, name: p.name, types: p.types,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`,
      })));
    } catch {}
  }
  results.sort((a, b) => a.id - b.id);
  return results;
}

export default async function SEOPokemonPage({ title, description, breadcrumb, seeAlso, ids, fetchType }: SEOPokemonPageProps) {
  let pokemon: PokemonCard[] = [];

  try {
    let targetIds: number[] = ids ?? [];
    if (!ids && fetchType) {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${fetchType}`, {
        next: { revalidate: 86400 },
      });
      const data = await res.json();
      targetIds = (data.pokemon as { pokemon: { url: string } }[])
        .map(({ pokemon }) => {
          const parts = pokemon.url.split('/').filter(Boolean);
          return parseInt(parts[parts.length - 1]);
        })
        .filter(id => id > 0 && id <= 1025)
        .sort((a, b) => a - b);
    }
    if (targetIds.length > 0) {
      pokemon = await fetchPokemonData(targetIds);
    }
  } catch {}

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} /><div className={styles.dotYellow} /><div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>PokéDex</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <nav className={styles.breadcrumb}>
          <Link href="/pokedex" className={styles.breadLink}>DEX</Link>
          <span className={styles.breadSep}>›</span>
          <span className={styles.breadCurrent}>{breadcrumb}</span>
        </nav>

        <div className={styles.header}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{description}</p>
        </div>

        {seeAlso && seeAlso.length > 0 && (
          <div className={styles.seeAlso}>
            <span className={styles.seeAlsoLabel}>See also: </span>
            {seeAlso.map((link, i) => (
              <span key={link.href}>
                <Link href={link.href} className={styles.seeAlsoLink}>{link.label}</Link>
                {i < seeAlso.length - 1 && <span className={styles.seeSep}>, </span>}
              </span>
            ))}
          </div>
        )}

        <div className={styles.countLabel}>{pokemon.length} Pokémon</div>
        <SEOPokemonGrid pokemon={pokemon} />
      </div>
    </div>
  );
}
