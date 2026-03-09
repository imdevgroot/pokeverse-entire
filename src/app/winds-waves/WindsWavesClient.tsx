"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./winds-waves.module.css";

const BASE = "https://windswaves.pokemon.com/_images/feb_27_2026";
const GLOBAL = "https://windswaves.pokemon.com/_images/global";

const STARTERS = [
  {
    name: "Browt",
    category: "Bean Chick Pokemon",
    type: "Grass",
    height: "1'",
    weight: "7.7 lbs.",
    ability: "Overgrow",
    desc: "This Pokemon runs about energetically while photosynthesizing using the leaves on its brow. It's lively, but it can also be a bit clumsy.",
    img: `${BASE}/starter_grass.png`,
    color: "#5a9e3a",
    galleryImg: `${BASE}/grass_1_en.png`,
  },
  {
    name: "Pombon",
    category: "Puppy Pokemon",
    type: "Fire",
    height: "1'4\"",
    weight: "14.8 lbs.",
    ability: "Blaze",
    desc: "The area below its throat glows faintly from the heat-generating organ within its lungs. This Pokemon is guileless and friendly.",
    img: `${BASE}/starter_fire.png`,
    color: "#c8522a",
    galleryImg: `${BASE}/fire_1_en.png`,
  },
  {
    name: "Gecqua",
    category: "Water Gecko Pokemon",
    type: "Water",
    height: "1'",
    weight: "9.5 lbs.",
    ability: "Torrent",
    desc: "This Pokemon launches springy balls of water from its tail. Gecqua is very intelligent and maneuvers shrewdly while putting on airs.",
    img: `${BASE}/starter_water.png`,
    color: "#3a78c8",
    galleryImg: `${BASE}/water_1_en.png`,
  },
];

const GAMEPLAY_SCREENSHOTS = Array.from({ length: 12 }, (_, i) => `${BASE}/p03_${String(i + 1).padStart(2, "0")}.png`);

const CHARACTER_GALLERY = [`${BASE}/p04_01.png`, `${BASE}/p04_02.png`];

const PIKACHU_GALLERY = [`${BASE}/p06_01.png`, `${BASE}/p06_02.png`, `${BASE}/p06_04.png`, `${BASE}/p06_06.png`, `${BASE}/p06_08.png`];

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "trailer", label: "Trailer" },
  { id: "starters", label: "Starters" },
  { id: "characters", label: "Characters" },
  { id: "screenshots", label: "Screenshots" },
  { id: "pikachu", label: "Pikachu" },
];

const TYPE_COLORS: Record<string, string> = {
  Grass: "#5a9e3a", Fire: "#c8522a", Water: "#3a78c8",
};

export default function WindsWavesClient() {
  const [activeSection, setActiveSection] = useState("overview");
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [activeStarterGallery, setActiveStarterGallery] = useState<null | number>(null);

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
        <div className={styles.heroLeft}>
          {/* Game logos */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/logos_en_horizontal.png`}
            alt="Pokemon Winds and Pokemon Waves"
            className={styles.heroLogo}
          />
          <p className={styles.heroDesc}>
            The Pokemon Winds and Pokemon Waves games, all-new entries in the Pokemon video game series, will be released exclusively on Nintendo Switch 2 in a simultaneous worldwide release in 2027.
          </p>
          <p className={styles.heroDescSub}>
            These new titles feature an open world to explore, with beautiful windswept islands and a vast ocean with glittering waves that ebb and flow. The Pokemon that live in harmony with this region&apos;s lush environment have developed their own unique ecosystems.
          </p>
          <div className={styles.heroMeta}>
            <div className={styles.heroMetaItem}>
              <div className={styles.heroMetaLabel}>Platform</div>
              <div className={styles.heroMetaVal}>Nintendo Switch 2</div>
            </div>
            <div className={styles.heroMetaItem}>
              <div className={styles.heroMetaLabel}>Release</div>
              <div className={styles.heroMetaVal}>2027</div>
            </div>
            <div className={styles.heroMetaItem}>
              <div className={styles.heroMetaLabel}>Developer</div>
              <div className={styles.heroMetaVal}>Game Freak</div>
            </div>
            <div className={styles.heroMetaItem}>
              <div className={styles.heroMetaLabel}>Publisher</div>
              <div className={styles.heroMetaVal}>Nintendo / TPCi</div>
            </div>
          </div>
          <div className={styles.heroBtns}>
            <button className={styles.heroBtnPrimary} onClick={() => setVideoOpen(true)}>Watch Trailer</button>
            <a href="https://windswaves.pokemon.com/en-us/" target="_blank" rel="noopener noreferrer" className={styles.heroBtnSecondary}>Official Site</a>
          </div>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.heroThumb} onClick={() => setVideoOpen(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BASE}/trailer_thumbnail.png`} alt="Winds & Waves Trailer" className={styles.heroThumbImg} />
            <div className={styles.heroThumbOverlay}>
              <div className={styles.heroPlay}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#1a1a1a" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
              <span className={styles.heroPlayLabel}>Watch Announcement Trailer</span>
            </div>
          </div>
        </div>
      </div>

      {/* Version Versions side by side */}
      <div className={styles.versionsRow}>
        <div className={styles.versionCard}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${GLOBAL}/logos/pokemon_winds_logo_en.png`} alt="Pokemon Winds" className={styles.versionLogo} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/trainer_winds.png`} alt="Pokemon Winds Trainer" className={styles.versionTrainer} />
          <div className={styles.versionLabel}>Pokemon Winds</div>
        </div>
        <div className={styles.versionsDivider} />
        <div className={styles.versionCard}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${GLOBAL}/logos/pokemon_waves_logo_en.png`} alt="Pokemon Waves" className={styles.versionLogo} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/trainer_waves.png`} alt="Pokemon Waves Trainer" className={styles.versionTrainer} />
          <div className={styles.versionLabel}>Pokemon Waves</div>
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

      <div className={styles.content}>

        {/* TRAILER */}
        <section className={styles.section} id="trailer">
          <h2 className={styles.sectionTitle}>Announcement Trailer</h2>
          <div className={styles.trailerWrap} onClick={() => setVideoOpen(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BASE}/trailer_thumbnail.png`} alt="Winds & Waves Announcement Trailer" className={styles.trailerThumb} />
            <div className={styles.trailerOverlay}>
              <div className={styles.trailerPlayBtn}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#1a1a1a" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
              <span className={styles.trailerLabel}>Pokemon Winds and Pokemon Waves — Official Announcement Trailer</span>
            </div>
          </div>
        </section>

        {/* STARTERS */}
        <section className={styles.section} id="starters">
          <h2 className={styles.sectionTitle}>First Partner Pokemon</h2>
          <p className={styles.sectionDesc}>
            The three Pokemon you can partner up with are Browt, the Bean Chick Pokemon; Pombon, the Puppy Pokemon; and Gecqua, the Water Gecko Pokemon. Choose one to be your partner, and set out on a new adventure together!
          </p>

          <div className={styles.starterGrid}>
            {STARTERS.map((s, idx) => (
              <div key={s.name} className={styles.starterCard} style={{ "--starter-color": s.color } as React.CSSProperties}>
                <div className={styles.starterTypeTag} style={{ color: s.color, borderColor: s.color + "44", background: s.color + "18" }}>{s.type} Type</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.name} className={styles.starterImg} />
                <div className={styles.starterName}>{s.name}</div>
                <div className={styles.starterCategory}>{s.category}</div>
                <div className={styles.starterStats}>
                  <div className={styles.starterStat}>
                    <span className={styles.starterStatLabel}>Height</span>
                    <span className={styles.starterStatVal}>{s.height}</span>
                  </div>
                  <div className={styles.starterStat}>
                    <span className={styles.starterStatLabel}>Weight</span>
                    <span className={styles.starterStatVal}>{s.weight}</span>
                  </div>
                  <div className={styles.starterStat}>
                    <span className={styles.starterStatLabel}>Ability</span>
                    <span className={styles.starterStatVal}>{s.ability}</span>
                  </div>
                </div>
                <p className={styles.starterDesc}>{s.desc}</p>
                <button
                  className={styles.starterGalleryBtn}
                  style={{ borderColor: s.color + "66", color: s.color }}
                  onClick={() => setActiveStarterGallery(activeStarterGallery === idx ? null : idx)}
                >
                  {activeStarterGallery === idx ? "Hide Screenshots" : "View Screenshots"}
                </button>
                {activeStarterGallery === idx && (
                  <div className={styles.starterGallery}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.galleryImg} alt={`${s.name} gameplay`} className={styles.starterGalleryImg} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CHARACTERS */}
        <section className={styles.section} id="characters">
          <h2 className={styles.sectionTitle}>Main Characters</h2>
          <p className={styles.sectionDesc}>
            You, the player, will become the main character in this adventure when you dive into the world of Pokemon Winds and Pokemon Waves. The outfit your character dons will differ between versions.
          </p>
          <div className={styles.characterGrid}>
            <div className={styles.characterCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${GLOBAL}/logos/pokemon_winds_logo_en.png`} alt="Pokemon Winds" className={styles.characterVersionLogo} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/trainer_winds.png`} alt="Winds Trainer" className={styles.characterImg} />
              <div className={styles.characterCaption}>Pokemon Winds version character</div>
            </div>
            <div className={styles.characterScreenshots}>
              {CHARACTER_GALLERY.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt={`Character screenshot ${i + 1}`} className={styles.characterScreenshot} />
              ))}
              <p className={styles.characterNote}>
                Just what kind of story could be awaiting you? Look forward to future announcements.
              </p>
            </div>
            <div className={styles.characterCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${GLOBAL}/logos/pokemon_waves_logo_en.png`} alt="Pokemon Waves" className={styles.characterVersionLogo} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/trainer_waves.png`} alt="Waves Trainer" className={styles.characterImg} />
              <div className={styles.characterCaption}>Pokemon Waves version character</div>
            </div>
          </div>
        </section>

        {/* SCREENSHOTS */}
        <section className={styles.section} id="screenshots">
          <h2 className={styles.sectionTitle}>Screenshots</h2>
          <p className={styles.sectionDesc}>Screenshots are from a product in development and not final. Actual gameplay experience may vary.</p>

          {/* Main large screenshot viewer */}
          <div className={styles.screenshotMain}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GAMEPLAY_SCREENSHOTS[activeScreenshot]}
              alt={`Screenshot ${activeScreenshot + 1}`}
              className={styles.screenshotMainImg}
            />
            <button
              className={`${styles.screenshotArrow} ${styles.screenshotArrowLeft}`}
              onClick={() => setActiveScreenshot((p) => (p - 1 + GAMEPLAY_SCREENSHOTS.length) % GAMEPLAY_SCREENSHOTS.length)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button
              className={`${styles.screenshotArrow} ${styles.screenshotArrowRight}`}
              onClick={() => setActiveScreenshot((p) => (p + 1) % GAMEPLAY_SCREENSHOTS.length)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
            <div className={styles.screenshotCounter}>{activeScreenshot + 1} / {GAMEPLAY_SCREENSHOTS.length}</div>
          </div>

          {/* Thumbnail strip */}
          <div className={styles.screenshotStrip}>
            {GAMEPLAY_SCREENSHOTS.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={src}
                alt={`Screenshot ${i + 1}`}
                className={`${styles.screenshotThumb} ${activeScreenshot === i ? styles.screenshotThumbActive : ""}`}
                onClick={() => setActiveScreenshot(i)}
              />
            ))}
          </div>
        </section>

        {/* PIKACHU */}
        <section className={styles.section} id="pikachu">
          <h2 className={styles.sectionTitle}>Special Pikachu</h2>
          <p className={styles.sectionDesc}>
            The latest video featured the appearance of some Pikachu with a brand-new look. Just how could these Pikachu be involved in your adventure? Look forward to future announcements.
          </p>

          <div className={styles.pikachuRow}>
            <div className={styles.pikachuCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/pikachu_1.png`} alt="Mr. Windychu" className={styles.pikachuImg} />
              <div className={styles.pikachuName}>Mr. Windychu</div>
            </div>
            <div className={styles.pikachuCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/pikachu_2.png`} alt="Ms. Wavychu" className={styles.pikachuImg} />
              <div className={styles.pikachuName}>Ms. Wavychu</div>
            </div>
          </div>

          {/* Pikachu gallery screenshots */}
          <div className={styles.pikachuGallery}>
            {PIKACHU_GALLERY.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt={`Pikachu screenshot ${i + 1}`} className={styles.pikachuGalleryImg} />
            ))}
          </div>

          {/* special notice */}
          <div className={styles.pikachuNotice}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BASE}/p08_01_en.png`} alt="Pikachu announcement" className={styles.pikachuNoticeImg} />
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
              title="Pokemon Winds and Waves — Official Announcement Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
