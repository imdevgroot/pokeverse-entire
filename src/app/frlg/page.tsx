"use client";

import { useState } from "react";
import Link from "next/link";

const FRLG_BASE = "https://www.pokemon.com/static-assets/content-assets/cms2/img/video-games/_tiles/2026/firered-version-leafgreen-version/announce/inline";

const FEATURES = [
  { title: "Classic Kanto Story", desc: "Relive the original adventure through Pallet Town, all eight Gym Leaders, and the Elite Four on the path to becoming Champion." },
  { title: "Sevii Islands", desc: "Explore the Sevii Islands — a post-game archipelago exclusive to FireRed and LeafGreen with rare Pokemon, additional story content, and new trainers to battle." },
  { title: "Updated GBA Visuals", desc: "The full modernized sprite art from the 2004 originals — sharper, more colorful, and distinct from the Gen 1 classics on Game Boy." },
  { title: "Local Multiplayer", desc: "Trade and battle with friends using local communication on Nintendo Switch. Connect to complete your Pokedex." },
  { title: "All 386 Pokemon", desc: "Access the full Generation 3 Pokedex. Trade between FireRed and LeafGreen to catch every version-exclusive." },
  { title: "eShop Exclusive", desc: "Digital-only download on Nintendo eShop. No cartridge required — download and play on Switch instantly." },
];

const VERSION_EXCLUSIVES = {
  firered: ["Ekans", "Arbok", "Oddish", "Gloom", "Vileplume", "Psyduck", "Golduck", "Growlithe", "Arcanine", "Shellder", "Cloyster", "Scyther", "Electabuzz", "Pinsir (post-game)"],
  leafgreen: ["Sandshrew", "Sandslash", "Vulpix", "Ninetales", "Bellsprout", "Weepinbell", "Victreebel", "Slowpoke", "Slowbro", "Staryu", "Starmie", "Jynx", "Magmar", "Electabuzz (post-game)"],
};

const STARTERS = [
  { name: "Bulbasaur", type: "Grass / Poison", typeColor: "#4ade80", id: 1 },
  { name: "Charmander", type: "Fire", typeColor: "#fb923c", id: 4 },
  { name: "Squirtle", type: "Water", typeColor: "#60a5fa", id: 7 },
];

export default function FRLGPage() {
  const [videoGame, setVideoGame] = useState<"firered" | "leafgreen" | null>(null);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 60px" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12, color: "#94A3B8", marginBottom: 24 }}>
        <Link href="/" style={{ color: "#FFCB05", textDecoration: "none" }}>Home</Link>
        <span style={{ color: "rgba(255,203,5,0.15)" }}>/</span>
        <span>FireRed &amp; LeafGreen</span>
      </div>

      {/* Page title row */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", color: "#4ade80", marginBottom: 8, fontFamily: "var(--font-display)" }}>
          Available Now — Nintendo eShop
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 700, color: "#F8FAFC", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
          Pokemon FireRed &amp; LeafGreen
        </h1>
        <p style={{ fontSize: 13, color: "#94A3B8", marginTop: 8, lineHeight: 1.6, maxWidth: 620 }}>
          The classic Kanto remakes are back on Nintendo Switch. Released February 27, 2026 as a surprise drop during the 30th Anniversary Pokemon Presents broadcast.
        </p>
      </div>

      {/* Box art + info split */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 36 }}>

        {/* FireRed card */}
        <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ background: "linear-gradient(135deg, #7c1d00 0%, #c23b0a 50%, #e85d04 100%)", padding: "28px 24px 0", display: "flex", justifyContent: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/firered-cover.png" alt="Pokemon FireRed Version" style={{ width: 160, height: "auto", display: "block", borderRadius: 4, boxShadow: "0 8px 32px rgba(0,0,0,0.6)" }} />
          </div>
          <div style={{ padding: "20px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#f87171", marginBottom: 4 }}>FireRed Version</div>
            <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.6, marginBottom: 14 }}>
              The red path. Features Charizard on the cover and a unique set of version-exclusive Pokemon including Growlithe, Ekans, and Electabuzz.
            </div>
            <button
              onClick={() => setVideoGame("firered")}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 16px", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)", borderRadius: 9, color: "#f87171", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.2s", width: "100%", justifyContent: "center" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Watch Trailer
            </button>
          </div>
        </div>

        {/* LeafGreen card */}
        <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ background: "linear-gradient(135deg, #064e3b 0%, #15803d 50%, #4ade80 100%)", padding: "28px 24px 0", display: "flex", justifyContent: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/leafgreen-cover.png" alt="Pokemon LeafGreen Version" style={{ width: 160, height: "auto", display: "block", borderRadius: 4, boxShadow: "0 8px 32px rgba(0,0,0,0.6)" }} />
          </div>
          <div style={{ padding: "20px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#4ade80", marginBottom: 4 }}>LeafGreen Version</div>
            <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.6, marginBottom: 14 }}>
              The green path. Features Venusaur on the cover with its own exclusive roster including Vulpix, Bellsprout, Slowpoke, and Magmar.
            </div>
            <button
              onClick={() => setVideoGame("leafgreen")}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 16px", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)", borderRadius: 9, color: "#4ade80", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.2s", width: "100%", justifyContent: "center" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Watch Trailer
            </button>
          </div>
        </div>
      </div>

      {/* Key info strip */}
      <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 12, padding: "16px 24px", marginBottom: 36, display: "flex", gap: 0, flexWrap: "wrap" }}>
        {[
          { label: "Released", val: "Feb 27, 2026" },
          { label: "Platform", val: "Nintendo Switch" },
          { label: "Distribution", val: "eShop Only" },
          { label: "Original Release", val: "2004 (GBA)" },
          { label: "Developer", val: "Game Freak" },
          { label: "Occasion", val: "30th Anniversary" },
        ].map((item, i, arr) => (
          <div key={item.label} style={{ flex: "1 1 130px", padding: "8px 16px", borderRight: i < arr.length - 1 ? "1px solid #1e2d42" : "none" }}>
            <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em", color: "#94A3B8", marginBottom: 3, fontFamily: "var(--font-display)" }}>{item.label}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#F8FAFC" }}>{item.val}</div>
          </div>
        ))}
      </div>

      {/* Screenshots */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Screenshots</h2>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRLG_BASE}/01.png`} alt="Screenshot 1" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, border: "1px solid #1e2d42", display: "block", gridRow: "1 / span 2" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRLG_BASE}/02-en.png`} alt="Screenshot 2" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, border: "1px solid #1e2d42", display: "block" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRLG_BASE}/03-en.png`} alt="Screenshot 3" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, border: "1px solid #1e2d42", display: "block" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRLG_BASE}/04-en.png`} alt="Screenshot 4" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, border: "1px solid #1e2d42", display: "block", gridColumn: "2 / span 2" }} />
        </div>
      </div>

      {/* Choose your starter */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Choose Your Starter</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {STARTERS.map((s) => (
            <div key={s.name} style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 12, padding: "20px 16px", textAlign: "center", transition: "all 0.2s", cursor: "default" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${s.id}.png`} alt={s.name} style={{ width: 80, height: 80, objectFit: "contain", display: "block", margin: "0 auto 10px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))" }} />
              <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#F8FAFC", marginBottom: 4 }}>{s.name}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: s.typeColor }}>{s.type}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Features</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 10, padding: "16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#F8FAFC", marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Version exclusives */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Version Exclusives</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#1a0a0a", border: "1px solid #3a1a1a", borderRadius: 10, padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/firered-cover.png" alt="FireRed" style={{ width: 32, height: "auto", borderRadius: 3 }} />
              <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#f87171", textTransform: "uppercase", letterSpacing: "0.06em" }}>FireRed Exclusives</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {VERSION_EXCLUSIVES.firered.map((p) => (
                <span key={p} style={{ fontSize: 11, background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", color: "#fca5a5", padding: "3px 8px", borderRadius: 20 }}>{p}</span>
              ))}
            </div>
          </div>
          <div style={{ background: "#0a1a0a", border: "1px solid #1a3a1a", borderRadius: 10, padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/leafgreen-cover.png" alt="LeafGreen" style={{ width: 32, height: "auto", borderRadius: 3 }} />
              <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#4ade80", textTransform: "uppercase", letterSpacing: "0.06em" }}>LeafGreen Exclusives</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {VERSION_EXCLUSIVES.leafgreen.map((p) => (
                <span key={p} style={{ fontSize: 11, background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)", color: "#86efac", padding: "3px 8px", borderRadius: 20 }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* About */}
      <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 12, padding: "20px 24px" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#F8FAFC", marginBottom: 12 }}>About These Re-Releases</h2>
        <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.75, margin: 0 }}>
          Pokemon FireRed Version and Pokemon LeafGreen Version were surprise-released on Nintendo Switch on February 27th, 2026, following the conclusion of the Pokemon Presents broadcast celebrating the franchise&apos;s 30th anniversary. Available exclusively as Nintendo eShop downloads, these classic remakes of Pokemon Red and Pokemon Green — originally released for Game Boy Advance in 2004 — bring the full Kantonian adventure to a modern platform. Whether you explored Kanto over 20 years ago or are picking it up for the first time, the region that started everything is back.
        </p>
      </div>

      {/* Trailer modal */}
      {videoGame && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          onClick={() => setVideoGame(null)}
        >
          <div style={{ width: "100%", maxWidth: 960, position: "relative" }} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setVideoGame(null)}
              style={{ position: "absolute", top: -42, right: 0, background: "transparent", border: "1px solid rgba(255,255,255,0.25)", color: "white", fontSize: 13, padding: "6px 14px", borderRadius: 7, cursor: "pointer", fontFamily: "var(--font-body)" }}
            >
              Close
            </button>
            <iframe
              style={{ width: "100%", aspectRatio: "16/9", borderRadius: 12, border: "none", display: "block" }}
              src="https://www.youtube.com/embed/k8c_C4vfUMo?autoplay=1"
              title="Pokemon FireRed & LeafGreen Official Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

