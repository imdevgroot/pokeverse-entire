import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pokemon Pokeopia — PokePortal v3",
  description: "City-building meets Pokemon battles. Build your dream Pokemon city, attract residents, and defend from rivals.",
};

export default function Page() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ marginBottom: 24 }}>
        <Link href="/" style={{ color: "#4fc3f7", fontSize: 12, textDecoration: "none" }}>Home</Link>
        <span style={{ color: "#1e2d42", margin: "0 6px" }}>/</span>
        <span style={{ color: "#b0bec5", fontSize: 12 }}>Pokemon Pokeopia</span>
      </div>
      <div style={{ display: "inline-block", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4fc3f7", background: "rgba(79,195,247,0.1)", border: "1px solid rgba(79,195,247,0.2)", padding: "3px 10px", borderRadius: 4, marginBottom: 16, fontFamily: "var(--font-display)" }}>LIVE</div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, color: "#e8edf5", marginBottom: 12, letterSpacing: "-0.02em" }}>Pokemon Pokeopia</h1>
      <p style={{ color: "#7a8aa0", fontSize: 14, lineHeight: 1.7, marginBottom: 32 }}>City-building meets Pokemon battles. Build your dream Pokemon city, attract residents, and defend from rivals.</p>
      <div style={{ background: "#0f1521", border: "1px solid #1e2d42", borderRadius: 12, padding: "40px 24px", textAlign: "center" }}>
        <div style={{ color: "#4a5568", fontSize: 13, marginBottom: 12 }}>Full page coming soon</div>
        <div style={{ color: "#7a8aa0", fontSize: 12 }}>This section is under construction. Check back for updates.</div>
      </div>
    </div>
  );
}
