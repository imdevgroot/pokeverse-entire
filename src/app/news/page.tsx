import Link from "next/link";
import type { Metadata } from "next";
import { NEWS_ARTICLES } from "@/lib/news-data";

export const metadata: Metadata = {
  title: "Latest Pokemon News — PokePortal v3",
  description: "All the latest Pokemon news, announcements, and updates.",
};

const TAG_COLORS: Record<string, string> = {
  "Winds & Waves": "#FFCB05",
  "TCG": "#a78bfa",
  "Horizons": "#f87171",
  "FireRed / LeafGreen": "#fb923c",
  "Pokeopia": "#34d399",
  "Competitive": "#fbbf24",
};

export default function NewsPage() {
  const featured = NEWS_ARTICLES[0];
  const rest = NEWS_ARTICLES.slice(1);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 60px" }}>
      <div style={{ marginBottom: 24 }}>
        <Link href="/" style={{ color: "#FFCB05", fontSize: 12, textDecoration: "none" }}>Home</Link>
        <span style={{ color: "rgba(255,203,5,0.15)", margin: "0 6px" }}>/</span>
        <span style={{ color: "#94A3B8", fontSize: 12 }}>News</span>
      </div>

      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, color: "#F8FAFC", marginBottom: 24, letterSpacing: "-0.02em" }}>
        Latest News
      </h1>

      {/* Featured article */}
      <Link href={`/news/${featured.slug}`} style={{ display: "block", textDecoration: "none", marginBottom: 28 }}>
        <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 14, overflow: "hidden", transition: "border-color 0.2s" }}>
          {featured.hero && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={featured.hero} alt={featured.title} style={{ width: "100%", aspectRatio: "21/9", objectFit: "cover", display: "block" }} />
          )}
          <div style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: TAG_COLORS[featured.tag] ?? "#FFCB05", background: `${TAG_COLORS[featured.tag] ?? "#FFCB05"}18`, padding: "3px 8px", borderRadius: 4, fontFamily: "var(--font-display)" }}>{featured.tag}</span>
              <span style={{ fontSize: 11, color: "#4a5568" }}>{featured.date}</span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginBottom: 8, letterSpacing: "-0.02em" }}>{featured.title}</div>
            <div style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6 }}>{featured.desc}</div>
          </div>
        </div>
      </Link>

      {/* Rest of articles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
        {rest.map((article) => (
          <Link key={article.slug} href={`/news/${article.slug}`} style={{ display: "block", textDecoration: "none" }}>
            <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 10, overflow: "hidden", height: "100%", transition: "border-color 0.2s", display: "flex", flexDirection: "column" }}>
              {article.hero && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={article.hero} alt={article.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
              )}
              {!article.hero && (
                <div style={{ width: "100%", aspectRatio: "16/9", background: "#131c2e", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${TAG_COLORS[article.tag] ?? "#FFCB05"}22`, border: `1px solid ${TAG_COLORS[article.tag] ?? "#FFCB05"}44` }} />
                </div>
              )}
              <div style={{ padding: "12px 14px", flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: TAG_COLORS[article.tag] ?? "#FFCB05", fontFamily: "var(--font-display)" }}>{article.tag}</span>
                  <span style={{ fontSize: 10, color: "#4a5568" }}>{article.date}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#F8FAFC", marginBottom: 6, lineHeight: 1.3 }}>{article.title}</div>
                <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.5 }}>{article.desc}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

