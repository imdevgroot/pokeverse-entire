import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pokemon FireRed & LeafGreen on Switch — PokePortal v3",
  description: "Pokemon FireRed and LeafGreen are now available on Nintendo Switch. The classic Kanto remakes are back.",
};

const FRLG_BASE = "https://www.pokemon.com/static-assets/content-assets/cms2/img/video-games/_tiles/2026/firered-version-leafgreen-version/announce/inline";

const FEATURES = [
  { title: "Classic Kanto Story", desc: "Relive the original adventure through Pallet Town, the Kanto region, and all eight Gym Leaders on the path to becoming Champion." },
  { title: "Sevii Islands", desc: "Explore the Sevii Islands — a post-game archipelago exclusive to FireRed and LeafGreen with rare Pokemon, additional story content, and new trainers to battle." },
  { title: "Updated GBA Graphics", desc: "The full GBA-era visual style of the original 2004 releases, including the modernized sprite art that set these remakes apart from the Gen 1 originals." },
  { title: "Local Multiplayer", desc: "Trade Pokemon and battle each other using local communication features on Nintendo Switch. Connect with friends to complete the Pokedex." },
  { title: "Complete Pokedex Access", desc: "Access all 386 Pokemon available in Generation 3. Trade between FireRed and LeafGreen to catch version-exclusive Pokemon." },
  { title: "Nintendo eShop Exclusive", desc: "Available as a digital-only download on Nintendo eShop. No cartridge required — download and play on Nintendo Switch." },
];

const VERSION_EXCLUSIVES = {
  firered: ["Ekans", "Arbok", "Oddish", "Gloom", "Vileplume", "Psyduck", "Golduck", "Growlithe", "Arcanine", "Shellder", "Cloyster", "Scyther", "Electabuzz", "Magmar (post-game)", "Pinsir (post-game)"],
  leafgreen: ["Sandshrew", "Sandslash", "Vulpix", "Ninetales", "Bellsprout", "Weepinbell", "Victreebel", "Slowpoke", "Slowbro", "Staryu", "Starmie", "Magmar", "Jynx", "Pinsir", "Electabuzz (post-game)"],
};

export default function FRLGPage() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 60px" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12, color: "#7a8aa0", marginBottom: 24 }}>
        <Link href="/" style={{ color: "#4fc3f7", textDecoration: "none" }}>Home</Link>
        <span style={{ color: "#1e2d42" }}>/</span>
        <span style={{ color: "#b0bec5" }}>FireRed &amp; LeafGreen</span>
      </div>

      {/* Hero split */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
        <div style={{ background: "#1a0a0a", border: "1px solid #3a1a1a", borderRadius: 14, padding: "24px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#f87171", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.25)", padding: "3px 10px", borderRadius: 4, width: "fit-content", fontFamily: "var(--font-display)" }}>AVAILABLE NOW</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "#e8edf5", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.2 }}>Pokemon FireRed Version</h1>
          <p style={{ fontSize: 13, color: "#b0bec5", lineHeight: 1.6, margin: 0 }}>The classic Kanto adventure returns on Nintendo Switch. Begin your journey in Pallet Town, battle all 8 Gym Leaders, and explore the Sevii Islands in this faithful re-release of the 2004 GBA classic.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRLG_BASE}/02-en.png`} alt="FireRed" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, display: "block" }} />
        </div>
        <div style={{ background: "#0a1a0a", border: "1px solid #1a3a1a", borderRadius: 14, padding: "24px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ade80", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.25)", padding: "3px 10px", borderRadius: 4, width: "fit-content", fontFamily: "var(--font-display)" }}>AVAILABLE NOW</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "#e8edf5", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.2 }}>Pokemon LeafGreen Version</h1>
          <p style={{ fontSize: 13, color: "#b0bec5", lineHeight: 1.6, margin: 0 }}>Explore Kanto from a fresh perspective. LeafGreen features version-exclusive Pokemon not found in FireRed, plus the same beloved Sevii Islands post-game content.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${FRLG_BASE}/03-en.png`} alt="LeafGreen" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, display: "block" }} />
        </div>
      </div>

      {/* Release info */}
      <div style={{ background: "#0f1521", border: "1px solid #1e2d42", borderRadius: 12, padding: "20px 24px", marginBottom: 32, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {[
          { label: "Released", val: "Feb 27, 2026" },
          { label: "Platform", val: "Nintendo Switch" },
          { label: "Distribution", val: "Nintendo eShop" },
          { label: "Original Release", val: "2004 (GBA)" },
          { label: "Developer", val: "Game Freak" },
          { label: "Occasion", val: "30th Anniversary" },
        ].map((item) => (
          <div key={item.label} style={{ borderRight: "1px solid #1e2d42", paddingRight: 12 }}>
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "#7a8aa0", marginBottom: 3, fontFamily: "var(--font-display)" }}>{item.label}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#e8edf5" }}>{item.val}</div>
          </div>
        ))}
      </div>

      {/* Screenshots */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#e8edf5", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Screenshots</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[`${FRLG_BASE}/01.png`, `${FRLG_BASE}/04-en.png`].map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt={`Screenshot ${i + 1}`} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, border: "1px solid #1e2d42", display: "block" }} />
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#e8edf5", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Features</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{ background: "#0f1521", border: "1px solid #1e2d42", borderRadius: 10, padding: "16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#e8edf5", marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: "#7a8aa0", lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Version exclusives */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#e8edf5", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #1e2d42" }}>Version Exclusives</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#1a0a0a", border: "1px solid #3a1a1a", borderRadius: 10, padding: "16px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#f87171", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>FireRed Exclusives</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {VERSION_EXCLUSIVES.firered.map((p) => (
                <span key={p} style={{ fontSize: 11, background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", color: "#fca5a5", padding: "3px 8px", borderRadius: 20 }}>{p}</span>
              ))}
            </div>
          </div>
          <div style={{ background: "#0a1a0a", border: "1px solid #1a3a1a", borderRadius: 10, padding: "16px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#4ade80", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>LeafGreen Exclusives</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {VERSION_EXCLUSIVES.leafgreen.map((p) => (
                <span key={p} style={{ fontSize: 11, background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)", color: "#86efac", padding: "3px 8px", borderRadius: 20 }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Context */}
      <div style={{ background: "#0f1521", border: "1px solid #1e2d42", borderRadius: 12, padding: "20px 24px" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#e8edf5", marginBottom: 12 }}>About These Re-Releases</h2>
        <p style={{ fontSize: 13, color: "#b0bec5", lineHeight: 1.7, margin: 0 }}>
          Pokemon FireRed Version and Pokemon LeafGreen Version were surprise-released on Nintendo Switch on February 27th, 2026, immediately following the conclusion of the Pokemon Presents broadcast celebrating the 30th anniversary of the Pokemon franchise. Available as Nintendo eShop-exclusive downloads, these classic remakes of Pokemon Red and Pokemon Green bring the full Kantonian adventure — originally released for Game Boy Advance in 2004 — to a modern platform. Whether you enjoyed these games over 20 years ago or are picking them up for the first time, the region that started everything is back.
        </p>
      </div>
    </div>
  );
}
