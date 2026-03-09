"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import styles from "./home.module.css";

// ─── TYPE COLORS ──────────────────────────────────────────────
const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A878", fire: "#F08030", water: "#6890F0", electric: "#F8D030",
  grass: "#78C850", ice: "#98D8D8", fighting: "#C03028", poison: "#A040A0",
  ground: "#E0C068", flying: "#A890F0", psychic: "#F85888", bug: "#A8B820",
  rock: "#B8A038", ghost: "#705898", dragon: "#7038F8", dark: "#705848",
  steel: "#B8B8D0", fairy: "#EE99AC",
};

// ─── CURATED DATA ────────────────────────────────────────────
const PINNED_PAGES = [
  { id: "winds-waves", icon: "🌊", label: "Winds & Waves News", href: "#winds-waves", badge: "NEW" },
  { id: "donut-maker", icon: "🍩", label: "Donut Maker", href: "/donut-maker", badge: null },
  { id: "pokeopia", icon: "🏙️", label: "Pokéopia News", href: "#pokeopia", badge: "NEW" },
  { id: "frlg", icon: "🔥", label: "FireRed & LeafGreen News", href: "#frlg", badge: null },
];

const FAVORITES_DEFAULT = [
  { id: "pokedex", icon: "📖", label: "Pokédex", href: "/pokedex" },
  { id: "tcg", icon: "🃏", label: "Cardex / TCG Library", href: "/tcg/sets" },
  { id: "team-builder", icon: "⚔️", label: "Team Builder", href: "/tools/team-weakness" },
  { id: "tracker", icon: "✅", label: "Pokédex Tracker", href: "/compare" },
  { id: "damage-calc", icon: "💥", label: "Damage Calculator", href: "/tools/damage" },
  { id: "horizons", icon: "🌅", label: "Pokémon Horizons", href: "#horizons" },
];

const FORGOTTEN_FORMS = [
  {
    id: 720, name: "Hoopa Unbound", game: "Pokémon Omega Ruby & Alpha Sapphire",
    desc: "Hoopa Unbound was obtainable only by using the Prison Bottle — a limited in-game item distributed via event.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/720-unbound.png",
  },
  {
    id: 647, name: "Keldeo Resolute Form", game: "Pokémon Black 2 & White 2",
    desc: "Keldeo transforms into its Resolute Form only after learning Secret Sword, a move available through a now-expired event.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/647-resolute.png",
  },
  {
    id: 746, name: "Wishiwashi School Form", game: "Pokémon Sun & Moon",
    desc: "A single, weak fish that becomes a massive school at level 20+. Often overlooked in competitive play.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/746-school.png",
  },
  {
    id: 710, name: "Pumpkaboo Super Size", game: "Pokémon X & Y",
    desc: "One of four size variants of Pumpkaboo — Super Size has the highest HP but slowest Speed of them all.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/710-super.png",
  },
  {
    id: 774, name: "Minior Core Form", game: "Pokémon Sun & Moon",
    desc: "Minior reveals its colorful core form when its HP drops below 50% — the color is determined at catch and can never change.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/774-red-meteor.png",
  },
  {
    id: 745, name: "Lycanroc Dusk Form", game: "Pokémon Ultra Sun & Ultra Moon",
    desc: "Obtainable only by evolving Rockruff with the Own Tempo ability during the evening — a form many players missed entirely.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/745-dusk.png",
  },
  {
    id: 422, name: "Shellos West Sea", game: "Pokémon Diamond & Pearl",
    desc: "East vs. West Sea Shellos differ based on where they are found in Sinnoh — regional variants before they were mainstream.",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/422.png",
  },
];

const PIKACHU_FORMS = [
  { name: "Original Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10080.png" },
  { name: "Hoenn Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10081.png" },
  { name: "Sinnoh Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10082.png" },
  { name: "Unova Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10083.png" },
  { name: "Kalos Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10084.png" },
  { name: "Alola Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10085.png" },
  { name: "Partner Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10086.png" },
  { name: "World Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10160.png" },
];

const WW_NEWS = [
  {
    tag: "Winds & Waves",
    title: "Official Announcement Trailer — Pokémon Winds & Waves",
    desc: "The long-awaited next mainline Pokémon title is officially announced. Watch the full reveal trailer.",
    date: "Mar 8, 2025",
    thumb: null,
    youtubeId: "dQw4w9WgXcQ", // placeholder
    emoji: "🌊",
  },
  {
    tag: "New Pokémon",
    title: "New Starter Trio Revealed for Winds & Waves",
    desc: "Three brand-new starter Pokémon representing the game's aquatic, wind, and storm themes.",
    date: "Mar 8, 2025",
    thumb: null,
    emoji: "🌿",
  },
  {
    tag: "Gameplay",
    title: "Open-World Sailing Mechanic Confirmed",
    desc: "Players can traverse massive oceanic regions with a fully controllable sailboat — Pokémon will appear in the wild ocean.",
    date: "Mar 7, 2025",
    thumb: null,
    emoji: "⛵",
  },
  {
    tag: "Characters",
    title: "New Rival & Professor Introduced",
    desc: "Meet your rival Maren and the region\'s Pokémon professor, Professor Coral.",
    date: "Mar 7, 2025",
    thumb: null,
    emoji: "👤",
  },
];

const WW_CHARACTERS = [
  { name: "Maren", emoji: "👩", desc: "Your rival" },
  { name: "Prof. Coral", emoji: "🧑‍🔬", desc: "Region prof" },
  { name: "Lena", emoji: "👧", desc: "Your partner" },
  { name: "Captain Rex", emoji: "🧔", desc: "Sea captain" },
  { name: "Kira", emoji: "🙎‍♀️", desc: "Gym Leader" },
];

const POKEOPIA_NEWS = [
  {
    tag: "Pokéopia",
    title: "Pokémon Pokéopia — City-Building Meets Pokémon Battles",
    desc: "Build your dream Pokémon city, attract Pokémon residents, and defend it from rival trainers.",
    date: "Feb 20, 2025",
    emoji: "🏙️",
  },
  {
    tag: "Feature",
    title: "Pokéopia Season 2 Update Drops With New Districts",
    desc: "New beach district, industrial quarter, and festival grounds added in the Season 2 content drop.",
    date: "Feb 18, 2025",
    emoji: "🏗️",
  },
  {
    tag: "Event",
    title: "Pokéopia Valentine\'s Festival — Limited Pokémon",
    desc: "Luvdisc, Sylveon, and Gardevoir are featured in the limited Valentine\'s event through Feb 28.",
    date: "Feb 14, 2025",
    emoji: "💕",
  },
];

const LATEST_NEWS = [
  { day: "8", month: "Mar", tag: "Winds & Waves", title: "Pokémon Winds & Waves Announced — Full Region Revealed", desc: "A brand-new region inspired by the Pacific Northwest coastline and Norse mythology." },
  { day: "7", month: "Mar", tag: "TCG", title: "New TCG Set 'Tidal Surge' Revealed — 200+ Cards", desc: "The upcoming TCG set includes 12 new ex cards, 4 VMAX reprints, and a special golden Lugia illustration rare." },
  { day: "6", month: "Mar", tag: "Horizons", title: "Pokémon Horizons Season 2 Episode List Leaked", desc: "A full episode list for the upcoming season has leaked, revealing the return of a fan-favorite character." },
  { day: "5", month: "Mar", tag: "FireRed / LeafGreen", title: "FireRed & LeafGreen Remakes Reportedly in Development", desc: "Multiple credible leakers have corroborated that FRLG remakes are planned for a 2026 Switch 2 release." },
  { day: "4", month: "Mar", tag: "Pokéopia", title: "Pokéopia x Pokémon GO Crossover Event Announced", desc: "Special GO event lets you transfer city Pokémon to Pokéopia — event runs April 1–15." },
  { day: "3", month: "Mar", tag: "Competitive", title: "VGC 2025 Spring Invitational Results — Top 8 Teams", desc: "Miraidon and Chien-Pao dominate the Top 8 at the Spring Invitational in Charlotte, NC." },
  { day: "2", month: "Mar", tag: "Winds & Waves", title: "Winds & Waves Pre-Order Bonuses Revealed", desc: "Pre-order bonuses include a shiny Starter, a special Poké Ball set, and a digital artbook." },
  { day: "1", month: "Mar", tag: "TCG", title: "Tidal Surge Pre-Release Dates Announced — April 18-21", desc: "Local game stores worldwide can now sign up to host the Tidal Surge Pre-Release event." },
];

const POKEOPIA_QUICKLINKS = [
  { label: "City Builder", emoji: "🏗️", href: "#" },
  { label: "Pokémon Residents", emoji: "🏠", href: "#" },
  { label: "Season 2", emoji: "🌟", href: "#" },
  { label: "Leaderboard", emoji: "🏆", href: "#" },
  { label: "Events", emoji: "🎉", href: "#" },
  { label: "Item Shop", emoji: "🛍️", href: "#" },
];

const WW_QUICKLINKS = [
  { label: "Reveal Trailer", emoji: "🎬", href: "#" },
  { label: "New Pokémon", emoji: "✨", href: "#" },
  { label: "Region Map", emoji: "🗺️", href: "#" },
  { label: "Starters", emoji: "🌿", href: "#" },
  { label: "Pre-Order", emoji: "🛒", href: "#" },
  { label: "Pikachu Forms", emoji: "⚡", href: "#" },
];

// ─── SEED-BASED RANDOM ────────────────────────────────────────
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getTodaySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

// ─── SVG ICONS ────────────────────────────────────────────────
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const PinIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>
  </svg>
);
const StarIcon = ({ filled }: { filled?: boolean }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#e2b96f" : "none"} stroke={filled ? "#e2b96f" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const RefreshIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);
const ArrowRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);
const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#333" stroke="none">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

// ─── PORTAL HOME ──────────────────────────────────────────────
export default function PortalHome() {
  const [favorites, setFavorites] = useState<string[]>(FAVORITES_DEFAULT.map((f) => f.id));
  const [videoOpen, setVideoOpen] = useState(false);
  const [pod, setPod] = useState<{
    name: string; id: number; types: string[]; hp: number; atk: number; spd: number; sprite: string;
  } | null>(null);
  const [podLoading, setPodLoading] = useState(true);

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("portalFavorites");
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

  const saveFavorites = (favs: string[]) => {
    setFavorites(favs);
    localStorage.setItem("portalFavorites", JSON.stringify(favs));
  };

  const toggleFav = (id: string) => {
    saveFavorites(
      favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]
    );
  };

  // Fetch Pokémon of the Day
  const fetchPOD = useCallback(async (seed?: number) => {
    setPodLoading(true);
    const s = seed ?? getTodaySeed();
    const pokemonId = Math.floor(seededRandom(s) * 1025) + 1;
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
      const data = await res.json();
      setPod({
        name: data.name,
        id: data.id,
        types: data.types.map((t: { type: { name: string } }) => t.type.name),
        hp: data.stats[0].base_stat,
        atk: data.stats[1].base_stat,
        spd: data.stats[5].base_stat,
        sprite: data.sprites.other["official-artwork"].front_default ||
                data.sprites.front_default,
      });
    } catch {}
    setPodLoading(false);
  }, []);

  useEffect(() => { fetchPOD(); }, [fetchPOD]);

  // Forgotten Form of the Day (seed-based)
  const seed = getTodaySeed();
  const forgottenIdx = Math.floor(seededRandom(seed + 1) * FORGOTTEN_FORMS.length);
  const forgottenForm = FORGOTTEN_FORMS[forgottenIdx];

  return (
    <div className={styles.portal}>
      {/* ─── TOP BAR ─── */}
      <header className={styles.topBar}>
        <Link href="/" className={styles.topBarLogo}>
          <span className={styles.topBarLogoText}>PokéPortal</span>
          <span className={styles.topBarVersion}>v3</span>
        </Link>
        <div className={styles.topBarSearch}>
          <span className={styles.topBarSearchIcon}><SearchIcon /></span>
          <input
            className={styles.topBarSearchInput}
            placeholder="Search Pokémon, news, tools..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const val = (e.target as HTMLInputElement).value.trim();
                if (val) window.location.href = `/pokedex?q=${encodeURIComponent(val)}`;
              }
            }}
          />
        </div>
        <div className={styles.topBarActions}>
          <Link href="/pokedex" className={styles.topBarBtn}>Pokédex</Link>
          <Link href="/tcg/sets" className={styles.topBarBtn}>TCG</Link>
          <Link href="/tools/damage" className={styles.topBarBtn}>Tools</Link>
          <Link href="/favorites" className={styles.topBarBtn}>⭐ Favorites</Link>
        </div>
      </header>

      {/* ─── LEFT SIDEBAR ─── */}
      <aside className={styles.sidebar}>
        {/* PINNED */}
        <div className={styles.sideSection}>
          <div className={styles.sideSectionHeader}>
            <PinIcon /> Pinned
          </div>
          {PINNED_PAGES.map((p) => (
            <Link key={p.id} href={p.href} className={styles.sideLink}>
              <span className={styles.sideLinkIcon}>{p.icon}</span>
              <span className={styles.sideLinkText}>{p.label}</span>
              {p.badge === "NEW" && <span className={styles.sideLinkNew}>NEW</span>}
            </Link>
          ))}
        </div>

        <div className={styles.sideDivider} />

        {/* FAVORITES */}
        <div className={styles.sideSection}>
          <div className={styles.sideSectionHeader}>
            <StarIcon /> Favorites
          </div>
          {FAVORITES_DEFAULT.map((f) => {
            const isStarred = favorites.includes(f.id);
            return (
              <div
                key={f.id}
                className={styles.sideLink}
                onClick={() => window.location.href = f.href}
                style={{ cursor: "pointer" }}
              >
                <span className={styles.sideLinkIcon}>{f.icon}</span>
                <span className={styles.sideLinkText}>{f.label}</span>
                <button
                  className={`${styles.starBtn} ${isStarred ? styles.starBtnActive : ""}`}
                  onClick={(e) => { e.stopPropagation(); toggleFav(f.id); }}
                  title={isStarred ? "Unstar" : "Star"}
                >
                  <StarIcon filled={isStarred} />
                </button>
              </div>
            );
          })}
        </div>

        <div className={styles.sideDivider} />

        {/* QUICK NAV */}
        <div className={styles.sideSection}>
          <div className={styles.sideSectionHeader}>Quick Nav</div>
          <Link href="/pokedex" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>📖</span>
            <span className={styles.sideLinkText}>All Pokémon</span>
            <span className={styles.sideLinkBadge}>1025</span>
          </Link>
          <Link href="/moves" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>💫</span>
            <span className={styles.sideLinkText}>Moves</span>
          </Link>
          <Link href="/items" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>🎒</span>
            <span className={styles.sideLinkText}>Items</span>
          </Link>
          <Link href="/abilities" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>⚡</span>
            <span className={styles.sideLinkText}>Abilities</span>
          </Link>
          <Link href="/type-chart" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>🗺️</span>
            <span className={styles.sideLinkText}>Type Chart</span>
          </Link>
          <Link href="/size-chart" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>📏</span>
            <span className={styles.sideLinkText}>Size Chart</span>
          </Link>
          <Link href="/speed-tiers" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>🏃</span>
            <span className={styles.sideLinkText}>Speed Tiers</span>
          </Link>
          <Link href="/compare" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}>⚖️</span>
            <span className={styles.sideLinkText}>Compare</span>
          </Link>
        </div>
      </aside>

      {/* ─── MAIN FEED ─── */}
      <main className={styles.main}>

        {/* === WINDS & WAVES === */}
        <section className={styles.newsSection} id="winds-waves">
          <div className={styles.newsSectionHeader}>
            <div className={styles.newsSectionTitle}>
              <span style={{ fontSize: 20 }}>🌊</span>
              <span className={styles.newsSectionTitleText}>Pokémon Winds &amp; Waves</span>
              <span className={`${styles.newsSectionBadge} ${styles.badgeNew}`}>NEW</span>
            </div>
            <a href="#winds-waves" className={styles.seeAllLink}>See all <ArrowRight /></a>
          </div>

          {/* Featured Card — Announcement Trailer */}
          <div className={styles.featuredCard}>
            <div className={styles.featuredThumb} onClick={() => setVideoOpen(true)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                alt="Winds & Waves Announcement Trailer"
                className={styles.featuredThumbImg}
              />
              <div className={styles.featuredPlayOverlay}>
                <div className={styles.playBtn}><PlayIcon /></div>
              </div>
            </div>
            <div className={styles.featuredMeta}>
              <span className={styles.featuredMetaTag}>TRAILER</span>
              <div className={styles.featuredMetaContent}>
                <div className={styles.featuredMetaTitle}>Official Announcement Trailer — Pokémon Winds &amp; Waves</div>
                <div className={styles.featuredMetaDesc}>A brand-new Pokémon adventure across vast oceans and uncharted islands. Set sail, discover, and catch.</div>
                <div className={styles.featuredMetaDate}>March 8, 2025</div>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.quickLinks}>
            {WW_QUICKLINKS.map((l) => (
              <a key={l.label} href={l.href} className={styles.quickLink}>
                {l.emoji} {l.label}
              </a>
            ))}
          </div>

          {/* Special Pikachu Forms */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: "#7a8aa0", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10, fontFamily: "var(--font-display)" }}>
              Special Pikachu Forms
            </div>
            <div className={styles.formStrip}>
              {PIKACHU_FORMS.map((f) => (
                <div key={f.name} className={styles.formCard}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.sprite} alt={f.name} className={styles.formCardImg} />
                  <div className={styles.formCardName}>{f.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Characters */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: "#7a8aa0", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10, fontFamily: "var(--font-display)" }}>
              Characters
            </div>
            <div className={styles.charStrip}>
              {WW_CHARACTERS.map((c) => (
                <div key={c.name} className={styles.charCard}>
                  <div className={styles.charAvatar} style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, background: "#131c2e" }}>
                    {c.emoji}
                  </div>
                  <div className={styles.charName}>{c.name}<br /><span style={{ color: "#4a5568", fontSize: 10 }}>{c.desc}</span></div>
                </div>
              ))}
            </div>
          </div>

          {/* Related News Grid */}
          <div style={{ fontSize: 12, color: "#7a8aa0", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10, fontFamily: "var(--font-display)" }}>
            Related Articles
          </div>
          <div className={styles.newsGrid}>
            {WW_NEWS.slice(1).map((n) => (
              <div key={n.title} className={styles.newsCard}>
                <div className={styles.newsCardThumbPlaceholder}>{n.emoji}</div>
                <div className={styles.newsCardBody}>
                  <div className={styles.newsCardTag}>{n.tag}</div>
                  <div className={styles.newsCardTitle}>{n.title}</div>
                  <div className={styles.newsCardDesc}>{n.desc}</div>
                  <div className={styles.newsCardDate}>{n.date}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === POKÉOPIA === */}
        <section className={styles.newsSection} id="pokeopia">
          <div className={styles.newsSectionHeader}>
            <div className={styles.newsSectionTitle}>
              <span style={{ fontSize: 20 }}>🏙️</span>
              <span className={styles.newsSectionTitleText}>Pokémon Pokéopia</span>
              <span className={`${styles.newsSectionBadge} ${styles.badgeLive}`}>LIVE</span>
            </div>
            <a href="#pokeopia" className={styles.seeAllLink}>See all <ArrowRight /></a>
          </div>

          {/* Quick links */}
          <div className={styles.quickLinks}>
            {POKEOPIA_QUICKLINKS.map((l) => (
              <a key={l.label} href={l.href} className={styles.quickLink}>
                {l.emoji} {l.label}
              </a>
            ))}
          </div>

          <div className={styles.newsGrid}>
            {POKEOPIA_NEWS.map((n) => (
              <div key={n.title} className={styles.newsCard}>
                <div className={styles.newsCardThumbPlaceholder}>{n.emoji}</div>
                <div className={styles.newsCardBody}>
                  <div className={styles.newsCardTag}>{n.tag}</div>
                  <div className={styles.newsCardTitle}>{n.title}</div>
                  <div className={styles.newsCardDesc}>{n.desc}</div>
                  <div className={styles.newsCardDate}>{n.date}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === LATEST NEWS === */}
        <section className={styles.newsSection}>
          <div className={styles.newsSectionHeader}>
            <div className={styles.newsSectionTitle}>
              <span style={{ fontSize: 20 }}>📰</span>
              <span className={styles.newsSectionTitleText}>Latest News</span>
            </div>
            <a href="#latest" className={styles.seeAllLink}>Archive <ArrowRight /></a>
          </div>

          <div className={styles.latestNewsList}>
            {LATEST_NEWS.map((n, i) => (
              <div key={i} className={styles.latestNewsItem}>
                <div className={styles.latestNewsDate}>
                  <div className={styles.latestNewsDateDay}>{n.day}</div>
                  <div className={styles.latestNewsDateMonth}>{n.month}</div>
                </div>
                <div className={styles.latestNewsDivider} />
                <div className={styles.latestNewsContent}>
                  <div className={styles.latestNewsTag}>{n.tag}</div>
                  <div className={styles.latestNewsTitle}>{n.title}</div>
                  <div className={styles.latestNewsDesc}>{n.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ─── RIGHT PANEL ─── */}
      <aside className={styles.rightPanel}>

        {/* Pokémon of the Day */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <span className={styles.widgetTitle}>⚡ Pokémon of the Day</span>
            <button className={styles.widgetRefresh} onClick={() => fetchPOD(Math.random() * 999999 | 0)} title="New Pokémon">
              <RefreshIcon />
            </button>
          </div>
          <div className={styles.widgetBody}>
            {podLoading ? (
              <>
                <div className={`${styles.skeleton} ${styles.skeletonSpriteCircle}`} />
                <div className={`${styles.skeleton} ${styles.skeletonText}`} style={{ width: "60%", margin: "0 auto 8px" }} />
                <div className={`${styles.skeleton} ${styles.skeletonText}`} style={{ width: "40%", margin: "0 auto 8px" }} />
              </>
            ) : pod ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pod.sprite} alt={pod.name} className={styles.podSprite} />
                <div className={styles.podName}>{pod.name}</div>
                <div className={styles.podNumber}>#{String(pod.id).padStart(4, "0")}</div>
                <div className={styles.podTypes}>
                  {pod.types.map((t) => (
                    <span
                      key={t}
                      className={styles.typeBadge}
                      style={{ background: TYPE_COLORS[t] ?? "#888", color: "#fff" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className={styles.podStats}>
                  <div className={styles.podStat}>
                    <div className={styles.podStatVal}>{pod.hp}</div>
                    <div className={styles.podStatLabel}>HP</div>
                  </div>
                  <div className={styles.podStat}>
                    <div className={styles.podStatVal}>{pod.atk}</div>
                    <div className={styles.podStatLabel}>ATK</div>
                  </div>
                  <div className={styles.podStat}>
                    <div className={styles.podStatVal}>{pod.spd}</div>
                    <div className={styles.podStatLabel}>SPD</div>
                  </div>
                </div>
                <Link href={`/pokemon/${pod.id}`} className={styles.podViewBtn}>
                  View in Pokédex →
                </Link>
              </>
            ) : (
              <div style={{ textAlign: "center", color: "#7a8aa0", fontSize: 13 }}>Failed to load</div>
            )}
          </div>
        </div>

        {/* Forgotten Form of the Day */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <span className={styles.widgetTitle}>🌀 Forgotten Form</span>
          </div>
          <div className={styles.widgetBody}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={forgottenForm.sprite} alt={forgottenForm.name} className={styles.forgottenFormImg} />
            <div className={styles.forgottenFormName}>{forgottenForm.name}</div>
            <div className={styles.forgottenFormGame}>{forgottenForm.game}</div>
            <div className={styles.forgottenFormDesc}>{forgottenForm.desc}</div>
            <Link href={`/pokemon/${forgottenForm.id}`} className={styles.podViewBtn}>
              View Pokémon →
            </Link>
          </div>
        </div>

        {/* Card of the Day */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <span className={styles.widgetTitle}>🃏 Card of the Day</span>
          </div>
          <div className={styles.widgetBody}>
            <div className={styles.codCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.pokemontcg.io/sv1/1.png"
                alt="Card of the Day"
                className={styles.codCardImg}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div className={styles.codCardName}>Venusaur ex</div>
            <div className={styles.codCardSet}>Scarlet &amp; Violet · #001/198</div>
            <Link href="/tcg/sets" className={styles.podViewBtn}>
              Browse TCG Sets →
            </Link>
          </div>
        </div>

      </aside>

      {/* ─── VIDEO MODAL ─── */}
      {videoOpen && (
        <div className={styles.videoModal} onClick={() => setVideoOpen(false)}>
          <div className={styles.videoModalInner} onClick={(e) => e.stopPropagation()}>
            <button className={styles.videoModalClose} onClick={() => setVideoOpen(false)}>✕</button>
            <iframe
              className={styles.videoIframe}
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Pokémon Winds & Waves — Official Announcement Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
