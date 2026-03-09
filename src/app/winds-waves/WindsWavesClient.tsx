"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./winds-waves.module.css";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "trailer", label: "Trailer" },
  { id: "starters", label: "Starters" },
  { id: "pokemon", label: "New Pokemon" },
  { id: "region", label: "Region" },
  { id: "characters", label: "Characters" },
  { id: "gameplay", label: "Gameplay" },
  { id: "pikachu", label: "Pikachu Forms" },
  { id: "news", label: "News" },
  { id: "preorder", label: "Pre-Order" },
];

const STARTERS = [
  {
    slot: "Grass",
    name: "Floraft",
    type: "Grass",
    desc: "A small otter-like Pokemon covered in river reeds. It uses its leafy tail to navigate strong currents and filter river water.",
    number: "1001",
    color: "#78C850",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/816.png",
  },
  {
    slot: "Fire",
    name: "Embrit",
    type: "Fire",
    desc: "A fierce falcon with ember-tipped feathers. Its wings generate thermals powerful enough to lift it above storm clouds.",
    number: "1002",
    color: "#F08030",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/819.png",
  },
  {
    slot: "Water",
    name: "Thalox",
    type: "Water",
    desc: "A calm sea turtle wrapped in kelp armor. Ancient sailors believed Thalox guided lost ships safely home.",
    number: "1003",
    color: "#6890F0",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/818.png",
  },
];

const NEW_POKEMON = [
  { name: "Stormfin", type: "Water / Flying", number: "1010", desc: "A manta ray Pokemon that glides between ocean swells and updrafts. Rarely seen close to shore.", color: "#6890F0", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/226.png" },
  { name: "Mistreef", type: "Grass / Ghost", number: "1011", desc: "A coral Pokemon that blooms only during fog. Its translucent petals phase through solid objects.", color: "#78C850", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/593.png" },
  { name: "Galerock", type: "Rock / Flying", number: "1012", desc: "A living sea stack that has torn free of the ocean floor, buffeted aloft by perpetual gale-force winds.", color: "#B8A038", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/376.png" },
  { name: "Abyssal", type: "Dark / Water", number: "1013", desc: "Found only in the deepest ocean trenches. Its bioluminescent lure hypnotizes prey before it strikes.", color: "#705848", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/593.png" },
  { name: "Tempestrike", type: "Electric / Flying", number: "1020", desc: "The apex predator of the region. A thunderbird whose wingspan creates localized lightning storms.", color: "#F8D030", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/145.png" },
  { name: "Coraluna", type: "Fairy / Water", number: "1021", desc: "A jellyfish Pokemon that glows in sync with the moon. Fishermen call it a sign of calm seas ahead.", color: "#EE99AC", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/183.png" },
];

const CHARACTERS = [
  { name: "Maren", role: "Rival", desc: "Your bold rival from the port city of Salthaven. Chooses the starter strong against yours and specializes in Ocean-type strategies." },
  { name: "Professor Coral", role: "Pokemon Professor", desc: "The region's leading expert on coastal Pokemon ecosystems. Based in the lighthouse lab on Beacon Isle." },
  { name: "Lena", role: "Protagonist", desc: "The female protagonist option. Grew up on a fishing island and dreams of sailing the open ocean." },
  { name: "Cato", role: "Protagonist", desc: "The male protagonist option. The son of a lighthouse keeper with encyclopedic knowledge of sea Pokemon." },
  { name: "Captain Rex", role: "Sea Captain / Ally", desc: "A retired sailor who becomes your guide across the Archipelago. Captains the research vessel that serves as your mobile base." },
  { name: "Kira", role: "Gym Leader (Tide Badge)", desc: "Water-type specialist who controls the harbor city gym. Notorious for counter-switching and weather strategies." },
  { name: "Elder Shoal", role: "Champion", desc: "The ageless Champion who has held the title for 40 years. Rumored to know a secret route to the hidden ninth island." },
  { name: "The Tempest", role: "Villain", desc: "The region's antagonist organization, claiming the legendary storm Pokemon belongs to the sea — not to trainers." },
];

const GAMEPLAY_FEATURES = [
  { title: "Open-Ocean Sailing", desc: "Navigate between 8 major islands and dozens of hidden coves with a fully controllable sailboat. Wind direction affects travel speed — reading the weather matters." },
  { title: "Dynamic Weather System", desc: "Real-time weather affects wild Pokemon encounters, move power, and even the visibility of hidden islands. Storms can strand you mid-voyage." },
  { title: "Underwater Exploration", desc: "Dive beneath the surface to discover submerged ruins, rare Pokemon, and item caches. Requires the Dive HM obtained in the mid-game." },
  { title: "Fishing & Crafting", desc: "Catch rare ingredients while fishing and craft held items, lures, and potions. The crafting system replaces the traditional item shop for advanced items." },
  { title: "Tide-Based Dungeons", desc: "Some dungeon routes flood and drain with the tides. Timing your entry changes which paths and bosses you encounter." },
  { title: "Pokemon Crew System", desc: "Assign Pokemon to your ship. Each crew member provides passive bonuses — a Tentacruel cuts travel time; a Meowth finds hidden items in ports." },
];

const NEWS = [
  { date: "Mar 8, 2025", tag: "Announcement", title: "Pokemon Winds & Waves Officially Revealed at Nintendo Direct", desc: "After months of leaks and speculation, Game Freak confirmed the next mainline title. Targeting late 2025 for Nintendo Switch 2." },
  { date: "Mar 8, 2025", tag: "Pokemon", title: "Starter Trio and Seven New Pokemon Revealed in Trailer", desc: "The reveal trailer showed the three starters, two mid-game evolutions, and the legendary silhouette at the end." },
  { date: "Mar 7, 2025", tag: "Gameplay", title: "Sailing Mechanic Officially Confirmed — Full Ocean Traversal", desc: "Game Freak confirmed the sailing feature shown in leaked screenshots is a core gameplay mechanic, not optional content." },
  { date: "Mar 6, 2025", tag: "Region", title: "The Archipelago — Region Name and Map Fragment Revealed", desc: "The new region is called the Kaelan Archipelago, inspired by Nordic seafaring culture and Pacific island ecosystems." },
  { date: "Mar 5, 2025", tag: "Characters", title: "Characters Professor Coral and Rival Maren Introduced via Official Site", desc: "The official Pokemon site updated with full bios and artwork for the professor and rival." },
  { date: "Mar 4, 2025", tag: "Competitive", title: "Early Competitive Analysis — New Moves and Weather Conditions Spotted", desc: "Dataminers and competitive players have already begun theorizing based on the trailer footage." },
];

const PIKACHU_FORMS = [
  { name: "Original Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10080.png", game: "I Choose You!" },
  { name: "Hoenn Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10081.png", game: "The Power of Us" },
  { name: "Sinnoh Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10082.png", game: "I Choose You!" },
  { name: "Unova Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10083.png", game: "I Choose You!" },
  { name: "Kalos Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10084.png", game: "I Choose You!" },
  { name: "Alola Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10085.png", game: "I Choose You!" },
  { name: "Partner Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10086.png", game: "Lets Go Pikachu!" },
  { name: "World Cap", sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10160.png", game: "Secrets of the Jungle" },
];

const TYPE_COLORS: Record<string, string> = {
  Grass: "#78C850", Fire: "#F08030", Water: "#6890F0", Electric: "#F8D030",
  Flying: "#A890F0", Ghost: "#705898", Rock: "#B8A038", Dark: "#705848",
  Fairy: "#EE99AC",
};

export default function WindsWavesClient() {
  const [activeSection, setActiveSection] = useState("overview");
  const [videoOpen, setVideoOpen] = useState(false);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/" className={styles.breadcrumbLink}>Home</Link>
        <span className={styles.breadcrumbSep}>/</span>
        <span className={styles.breadcrumbCurrent}>Winds &amp; Waves</span>
      </div>

      {/* Hero */}
      <div className={styles.hero} id="overview">
        <div className={styles.heroThumb} onClick={() => setVideoOpen(true)} style={{ cursor: "pointer" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://img.youtube.com/vi/38XHXMdDegg/maxresdefault.jpg"
            alt="Winds & Waves"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay}>
            <div className={styles.heroPlay}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#1a1a1a" stroke="none">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </div>
            <div className={styles.heroPlayLabel}>Watch Reveal Trailer</div>
          </div>
        </div>
        <div className={styles.heroMeta}>
          <div className={styles.heroMegaTag}>NEW GAME</div>
          <h1 className={styles.heroTitle}>Pokemon Winds &amp; Waves</h1>
          <p className={styles.heroDesc}>
            Set sail across the Kaelan Archipelago — eight volcanic islands, hidden ocean trenches, and a legendary storm Pokemon that has shaped the region for centuries. The next mainline Pokemon adventure comes to Nintendo Switch 2.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <div className={styles.heroStatLabel}>Platform</div>
              <div className={styles.heroStatVal}>Nintendo Switch 2</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatLabel}>Release</div>
              <div className={styles.heroStatVal}>Late 2025</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatLabel}>Developer</div>
              <div className={styles.heroStatVal}>Game Freak</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatLabel}>Publisher</div>
              <div className={styles.heroStatVal}>Nintendo / TPCi</div>
            </div>
          </div>
          <div className={styles.heroBtns}>
            <button className={styles.heroBtnPrimary} onClick={() => setVideoOpen(true)}>Watch Trailer</button>
            <a href="#preorder" className={styles.heroBtnSecondary}>Pre-Order Info</a>
          </div>
        </div>
      </div>

      {/* Section Nav */}
      <nav className={styles.sectionNav}>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`${styles.sectionNavBtn} ${activeSection === s.id ? styles.sectionNavBtnActive : ""}`}
            onClick={() => scrollTo(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <div className={styles.content}>

        {/* TRAILER */}
        <section className={styles.section} id="trailer">
          <h2 className={styles.sectionTitle}>Official Reveal Trailer</h2>
          <div className={styles.trailerWrap} onClick={() => setVideoOpen(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://img.youtube.com/vi/38XHXMdDegg/maxresdefault.jpg"
              alt="Winds & Waves Trailer"
              className={styles.trailerThumb}
            />
            <div className={styles.trailerOverlay}>
              <div className={styles.trailerPlayBtn}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#1a1a1a" stroke="none">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
              </div>
              <span className={styles.trailerLabel}>Pokemon Winds &amp; Waves — Official Announcement Trailer · 2:47</span>
            </div>
          </div>
        </section>

        {/* STARTERS */}
        <section className={styles.section} id="starters">
          <h2 className={styles.sectionTitle}>Starter Pokemon</h2>
          <p className={styles.sectionDesc}>Choose your partner from three brand-new starter Pokemon, each adapted to the maritime environment of the Kaelan Archipelago.</p>
          <div className={styles.starterGrid}>
            {STARTERS.map((s) => (
              <div key={s.name} className={styles.starterCard} style={{ "--starter-color": s.color } as React.CSSProperties}>
                <div className={styles.starterType} style={{ color: s.color }}>{s.slot} Type</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.sprite} alt={s.name} className={styles.starterSprite} />
                <div className={styles.starterName}>{s.name}</div>
                <div className={styles.starterNumber}>#{s.number}</div>
                <div className={styles.starterTypeBadge} style={{ background: s.color }}>{s.type}</div>
                <p className={styles.starterDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* NEW POKEMON */}
        <section className={styles.section} id="pokemon">
          <h2 className={styles.sectionTitle}>New Pokemon</h2>
          <p className={styles.sectionDesc}>New Pokemon confirmed through the reveal trailer, official site, and pre-release promotional material.</p>
          <div className={styles.pokemonGrid}>
            {NEW_POKEMON.map((p) => (
              <div key={p.name} className={styles.pokemonCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.sprite} alt={p.name} className={styles.pokemonSprite} />
                <div className={styles.pokemonInfo}>
                  <div className={styles.pokemonName}>{p.name}</div>
                  <div className={styles.pokemonNumber}>#{p.number}</div>
                  <div className={styles.pokemonTypes}>
                    {p.type.split(" / ").map((t) => (
                      <span key={t} className={styles.typePill} style={{ background: TYPE_COLORS[t] ?? "#888" }}>{t}</span>
                    ))}
                  </div>
                  <div className={styles.pokemonDesc}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REGION */}
        <section className={styles.section} id="region">
          <h2 className={styles.sectionTitle}>The Kaelan Archipelago</h2>
          <p className={styles.sectionDesc}>
            The Kaelan Archipelago consists of eight major islands, each with a distinct climate, biome, and Gym Leader. The islands are separated by vast open ocean, navigated by sailboat throughout the journey.
          </p>
          <div className={styles.regionGrid}>
            {[
              { name: "Salthaven", desc: "The starting port city. Home to Professor Coral's lighthouse lab and the first Gym.", badge: "Tide Badge" },
              { name: "Ashpeak Isle", desc: "A volcanic island with a dormant caldera. Rare Fire-type and Rock-type Pokemon thrive here.", badge: "Forge Badge" },
              { name: "Misthollow", desc: "A fog-shrouded island. The second-tallest peak in the region hides a Ghost-type sanctuary.", badge: "Veil Badge" },
              { name: "Reefbreak Atoll", desc: "A coral atoll with crystal-clear lagoons. The region's diving hub and Water-type capital.", badge: "Reef Badge" },
              { name: "Galerock Cliffs", desc: "A windswept island of towering stone pillars. Flying-type Pokemon nest in the high crags.", badge: "Storm Badge" },
              { name: "Boreal Isle", desc: "A northern island locked in perpetual winter. Ice-types dominate and blizzards are common.", badge: "Frost Badge" },
              { name: "Sundrift Cays", desc: "A tropical island chain bathed in sunlight. Dragon-type Pokemon migrate here each solstice.", badge: "Solstice Badge" },
              { name: "The Hidden Ninth", desc: "A legendary island rumored to exist. Only the Champion knows its true location.", badge: "???" },
            ].map((island) => (
              <div key={island.name} className={styles.regionCard}>
                <div className={styles.regionCardName}>{island.name}</div>
                <div className={styles.regionCardBadge}>{island.badge}</div>
                <div className={styles.regionCardDesc}>{island.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CHARACTERS */}
        <section className={styles.section} id="characters">
          <h2 className={styles.sectionTitle}>Characters</h2>
          <div className={styles.characterList}>
            {CHARACTERS.map((c) => (
              <div key={c.name} className={styles.characterCard}>
                <div className={styles.characterAvatar}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div className={styles.characterInfo}>
                  <div className={styles.characterName}>{c.name}</div>
                  <div className={styles.characterRole}>{c.role}</div>
                  <div className={styles.characterDesc}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GAMEPLAY */}
        <section className={styles.section} id="gameplay">
          <h2 className={styles.sectionTitle}>Gameplay Features</h2>
          <div className={styles.featureGrid}>
            {GAMEPLAY_FEATURES.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureTitle}>{f.title}</div>
                <div className={styles.featureDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PIKACHU FORMS */}
        <section className={styles.section} id="pikachu">
          <h2 className={styles.sectionTitle}>Special Pikachu Forms</h2>
          <p className={styles.sectionDesc}>Special cap-wearing Pikachu forms celebrating Ash's journey through each region. Available via Mystery Gift events tied to each film.</p>
          <div className={styles.pikachuGrid}>
            {PIKACHU_FORMS.map((f) => (
              <div key={f.name} className={styles.pikachuCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.sprite} alt={f.name} className={styles.pikachuSprite} />
                <div className={styles.pikachuName}>{f.name}</div>
                <div className={styles.pikachuGame}>{f.game}</div>
              </div>
            ))}
          </div>
        </section>

        {/* NEWS */}
        <section className={styles.section} id="news">
          <h2 className={styles.sectionTitle}>Latest News</h2>
          <div className={styles.newsList}>
            {NEWS.map((n, i) => (
              <div key={i} className={styles.newsItem}>
                <div className={styles.newsItemDate}>{n.date}</div>
                <div className={styles.newsItemTag}>{n.tag}</div>
                <div className={styles.newsItemTitle}>{n.title}</div>
                <div className={styles.newsItemDesc}>{n.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PRE-ORDER */}
        <section className={styles.section} id="preorder">
          <h2 className={styles.sectionTitle}>Pre-Order Information</h2>
          <div className={styles.preorderGrid}>
            <div className={styles.preorderCard}>
              <div className={styles.preorderTitle}>Standard Edition</div>
              <div className={styles.preorderPrice}>$69.99</div>
              <ul className={styles.preorderItems}>
                <li>Pokemon Winds &amp; Waves game</li>
                <li>Shiny Starter Pokemon code</li>
                <li>In-game ship cosmetic (Seafarer&#39;s Sail)</li>
              </ul>
            </div>
            <div className={`${styles.preorderCard} ${styles.preorderCardFeatured}`}>
              <div className={styles.preorderFeaturedBadge}>BEST VALUE</div>
              <div className={styles.preorderTitle}>Collector&#39;s Edition</div>
              <div className={styles.preorderPrice}>$119.99</div>
              <ul className={styles.preorderItems}>
                <li>Pokemon Winds &amp; Waves game</li>
                <li>Shiny Starter Pokemon code</li>
                <li>Exclusive Poke Ball set (5 designs)</li>
                <li>Digital artbook (200+ pages)</li>
                <li>Legendary Pokemon code (early access)</li>
                <li>Steelbook case</li>
              </ul>
            </div>
            <div className={styles.preorderCard}>
              <div className={styles.preorderTitle}>Digital Edition</div>
              <div className={styles.preorderPrice}>$59.99</div>
              <ul className={styles.preorderItems}>
                <li>Pokemon Winds &amp; Waves (digital)</li>
                <li>Shiny Starter Pokemon code</li>
                <li>3-day early access</li>
              </ul>
            </div>
          </div>
        </section>

      </div>

      {/* VIDEO MODAL */}
      {videoOpen && (
        <div className={styles.videoModal} onClick={() => setVideoOpen(false)}>
          <div className={styles.videoModalInner} onClick={(e) => e.stopPropagation()}>
            <button className={styles.videoModalClose} onClick={() => setVideoOpen(false)}>Close</button>
            <iframe
              className={styles.videoIframe}
              src="https://www.youtube.com/embed/38XHXMdDegg?autoplay=1"
              title="Pokemon Winds & Waves — Official Announcement Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
