"use client";

import { useState } from "react";
import Link from "next/link";

const BASE = "https://pokopia.pokemon.com";
const ASSETS = `${BASE}/assets/en-us/pages`;

const CHARACTERS = [
  {
    name: "Professor Tangrowth",
    basePokemon: "Tangrowth",
    role: "Guide",
    desc: "Affectionately known as Professor Tangrowth, this Pokemon is a vital guide to you and all the Pokemon you meet.",
    art: `${BASE}/_astro/character-tangrowth.Cw-cmRqf_Z1Y5rC0.webp`,
    screenshots: [`${ASSETS}/discover/1_professortangrowth.jpg`, `${ASSETS}/discover/2_professortangrowth.jpg`],
    sprite: `${ASSETS}/discover/tangrowth.png`,
  },
  {
    name: "Peakychu",
    basePokemon: "Pikachu",
    role: "Resident",
    desc: "What an unusually pale Pikachu... It wanders the island with a curious expression.",
    art: `${BASE}/_astro/character-peakychu.CmUdGaKR_ZE0dvh.webp`,
    screenshots: [`${ASSETS}/discover/1_peakychu.jpg`, `${ASSETS}/discover/2_peakychu.jpg`],
    sprite: `${ASSETS}/discover/pikachu.png`,
  },
  {
    name: "Mosslax",
    basePokemon: "Snorlax",
    role: "Resident",
    desc: "Moss has grown all over this Snorlax, and a flower sways atop its head. How long has it been asleep?",
    art: `${BASE}/_astro/character-mosslax.CJFXtalz_Z2vvqME.webp`,
    screenshots: [`${ASSETS}/discover/1_mosslax.jpg`, `${ASSETS}/discover/2_mosslax.jpg`],
    sprite: `${ASSETS}/discover/snorlax.png`,
  },
  {
    name: "Smearguru",
    basePokemon: "Smeargle",
    role: "Resident",
    desc: "What a colorful chum! It looks like quite the prolific painter! Its tail leaves vibrant streaks wherever it goes.",
    art: null,
    screenshots: [`${ASSETS}/discover/1_smearguru.jpg`],
    sprite: `${ASSETS}/discover/smeargle.png`,
  },
  {
    name: "DJ Rotom",
    basePokemon: "Rotom",
    role: "Resident",
    desc: "This Rotom inhabits a mini stereo. If you give it some CDs, it will liven things up with a variety of music.",
    art: null,
    screenshots: [`${ASSETS}/discover/1_stereo.jpg`, `${ASSETS}/discover/2_stereo.jpg`],
    sprite: `${ASSETS}/discover/rotom.png`,
  },
  {
    name: "Chef Dente",
    basePokemon: "Greedent",
    role: "Resident",
    desc: "This Greedent likes to store kitchen tools all over its body and treat everyone to its delicious dishes.",
    art: null,
    screenshots: [`${ASSETS}/discover/1_greedent.jpg`, `${ASSETS}/discover/2_greedent.jpg`],
    sprite: `${ASSETS}/discover/greedent.png`,
  },
];

const GALLERY = [
  `${ASSETS}/index/gallery-2_1.jpg`,
  `${ASSETS}/index/gallery-2_2.jpg`,
  `${ASSETS}/index/gallery-2_5.jpg`,
  `${ASSETS}/index/gallery-2_6.jpg`,
];

const FEATURES = [
  { title: "Play as Ditto", desc: "You play as a Ditto that has transformed to look like a human — unique in the Pokemon franchise. Use Ditto's shapeshifting abilities as you build and explore." },
  { title: "Craft & Build", desc: "Collect materials and craft items to create a cozy home and a charming world. Every structure is placed by hand as you build your utopia from scratch." },
  { title: "Pokemon Residents", desc: "Attract unique Pokemon characters to your world. Each resident has their own personality, role, and set of requests that expand your village." },
  { title: "Gardening & Farming", desc: "Plant and grow berries, flowers, and crops. Your garden attracts specific Pokemon and provides materials for crafting." },
  { title: "Multiplayer Visiting", desc: "After a satisfying day of crafting and building, relax in your very own paradise or invite Pokemon and your friends to visit." },
  { title: "Co-Developed with KOEI TECMO", desc: "Developed in partnership with KOEI TECMO, the studio behind games like Animal Crossing-adjacent life sims. Brings a refined simulation loop to Pokemon." },
];

export default function PokeopiaPage() {
  const [activeChar, setActiveChar] = useState(0);
  const [activeGallery, setActiveGallery] = useState(0);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const char = CHARACTERS[activeChar];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 60px" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12, color: "#94A3B8", marginBottom: 24 }}>
        <Link href="/" style={{ color: "#FFCB05", textDecoration: "none" }}>Home</Link>
        <span style={{ color: "rgba(255,203,5,0.15)" }}>/</span>
        <span style={{ color: "#94A3B8" }}>Pokemon Pokopia</span>
      </div>

      {/* Hero */}
      <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", marginBottom: 32, border: "1px solid #1e2d42" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${ASSETS}/index/hero-img.jpg`} alt="Pokemon Pokopia" style={{ width: "100%", aspectRatio: "21/9", objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(8,11,18,0.92) 0%, rgba(8,11,18,0.6) 50%, rgba(8,11,18,0.1) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, padding: "32px 36px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${ASSETS}/index/logo-pokopia.png`} alt="Pokemon Pokopia" style={{ width: 260, height: "auto" }} />
          <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6, maxWidth: 500, margin: 0 }}>
            Savor the slow life with a relaxing life simulation game devoted to crafting, creating, and building. Play as a Ditto and build a new life with Pokemon — from the ground up.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 8, padding: "8px 14px" }}>
              <div style={{ fontSize: 9, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--font-display)", marginBottom: 2 }}>Platform</div>
              <div style={{ fontSize: 12, color: "#F8FAFC", fontWeight: 600 }}>Nintendo Switch</div>
            </div>
            <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 8, padding: "8px 14px" }}>
              <div style={{ fontSize: 9, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--font-display)", marginBottom: 2 }}>Status</div>
              <div style={{ fontSize: 12, color: "#4ade80", fontWeight: 600 }}>Available Now</div>
            </div>
            <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 8, padding: "8px 14px" }}>
              <div style={{ fontSize: 9, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--font-display)", marginBottom: 2 }}>Developer</div>
              <div style={{ fontSize: 12, color: "#F8FAFC", fontWeight: 600 }}>Game Freak x KOEI TECMO</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Game Features</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 10, padding: "16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#F8FAFC", marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Screenshots gallery */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Screenshots</h2>
        <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", border: "1px solid #1e2d42", marginBottom: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={GALLERY[activeGallery]} alt={`Screenshot ${activeGallery + 1}`} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
          <button onClick={() => setActiveGallery((p) => (p - 1 + GALLERY.length) % GALLERY.length)} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: 40, height: 40, cursor: "pointer", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button onClick={() => setActiveGallery((p) => (p + 1) % GALLERY.length)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: 40, height: 40, cursor: "pointer", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {GALLERY.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt={`Thumb ${i + 1}`} onClick={() => setActiveGallery(i)} style={{ width: 100, aspectRatio: "16/9", objectFit: "cover", borderRadius: 6, cursor: "pointer", border: `2px solid ${activeGallery === i ? "#34d399" : "transparent"}`, opacity: activeGallery === i ? 1 : 0.5, transition: "all 0.15s" }} />
          ))}
        </div>
      </div>

      {/* Pokemon Characters */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Pokemon Residents</h2>
        <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6, marginBottom: 20 }}>Meet some of the extraordinary Pokemon you might encounter as you work to make your world a better place.</p>

        {/* Selector */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {CHARACTERS.map((c, i) => (
            <button key={c.name} onClick={() => setActiveChar(i)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: activeChar === i ? "rgba(52,211,153,0.1)" : "#1E293B", border: `1px solid ${activeChar === i ? "#34d399" : "rgba(255,203,5,0.15)"}`, borderRadius: 8, cursor: "pointer", color: activeChar === i ? "#34d399" : "#94A3B8", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-body)", transition: "all 0.15s" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.sprite} alt={c.basePokemon} style={{ width: 24, height: 24, objectFit: "contain" }} />
              {c.name}
            </button>
          ))}
        </div>

        {/* Selected character detail */}
        <div style={{ display: "grid", gridTemplateColumns: char.art ? "200px 1fr" : "1fr", gap: 20, background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 12, overflow: "hidden" }}>
          {char.art && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={char.art} alt={char.name} style={{ width: "100%", objectFit: "cover" }} />
          )}
          <div style={{ padding: "20px 24px" }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#34d399", marginBottom: 6, fontFamily: "var(--font-display)" }}>{char.role}</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginBottom: 4, letterSpacing: "-0.02em" }}>{char.name}</h3>
            <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 12 }}>Based on: {char.basePokemon}</div>
            <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.7, marginBottom: 16 }}>{char.desc}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
              {char.screenshots.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt={`${char.name} screenshot`} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 8, border: "1px solid #1e2d42", display: "block" }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Official trailer */}
      <div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Official Trailer</h2>
        <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", border: "1px solid #1e2d42", cursor: "pointer" }} onClick={() => setTrailerOpen(true)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://img.youtube.com/vi/-zpr21HzJ9Q/maxresdefault.jpg" alt="Pokemon Pokopia Trailer" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.5)", transition: "transform 0.2s" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#0a0e18"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
          </div>
        </div>
      </div>

      {trailerOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setTrailerOpen(false)}>
          <div style={{ width: "100%", maxWidth: 960, position: "relative" }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setTrailerOpen(false)} style={{ position: "absolute", top: -42, right: 0, background: "transparent", border: "1px solid rgba(255,255,255,0.25)", color: "white", fontSize: 13, padding: "6px 14px", borderRadius: 7, cursor: "pointer", fontFamily: "var(--font-body)" }}>Close</button>
            <iframe style={{ width: "100%", aspectRatio: "16/9", borderRadius: 12, border: "none", display: "block" }} src="https://www.youtube.com/embed/-zpr21HzJ9Q?autoplay=1" title="Pokemon Pokopia Official Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      )}
    </div>
  );
}

