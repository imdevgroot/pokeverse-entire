import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS_ARTICLES, getArticle } from "@/lib/news-data";
import type { Metadata } from "next";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Not Found" };
  return {
    title: `${article.title} — PokePortal v3`,
    description: article.desc,
  };
}

const TAG_COLORS: Record<string, string> = {
  "Winds & Waves": "#FFCB05",
  "TCG": "#a78bfa",
  "Horizons": "#f87171",
  "FireRed / LeafGreen": "#fb923c",
  "Pokeopia": "#34d399",
  "Competitive": "#fbbf24",
};

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const tagColor = TAG_COLORS[article.tag] ?? "#FFCB05";
  const related = NEWS_ARTICLES.filter((a) => a.slug !== slug && a.tag === article.tag).slice(0, 3);
  const more = NEWS_ARTICLES.filter((a) => a.slug !== slug && a.tag !== article.tag).slice(0, 3 - related.length);
  const sidebar = [...related, ...more];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 60px" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12, color: "#94A3B8", marginBottom: 24 }}>
        <Link href="/" style={{ color: "#FFCB05", textDecoration: "none" }}>Home</Link>
        <span style={{ color: "rgba(255,203,5,0.15)" }}>/</span>
        <Link href="/news" style={{ color: "#FFCB05", textDecoration: "none" }}>News</Link>
        <span style={{ color: "rgba(255,203,5,0.15)" }}>/</span>
        <span style={{ color: "#94A3B8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 300 }}>{article.title}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 28, alignItems: "start" }}>
        {/* Main article */}
        <div>
          {/* Tag + date */}
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: tagColor, background: `${tagColor}18`, border: `1px solid ${tagColor}33`, padding: "3px 10px", borderRadius: 4, fontFamily: "var(--font-display)" }}>{article.tag}</span>
            <span style={{ fontSize: 11, color: "#4a5568" }}>{article.date}</span>
          </div>

          {/* Title */}
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, color: "#F8FAFC", marginBottom: 16, lineHeight: 1.2, letterSpacing: "-0.03em" }}>{article.title}</h1>

          {/* Hero */}
          {article.hero && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.hero} alt={article.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 12, border: "1px solid #1e2d42", display: "block", marginBottom: 24 }} />
          )}

          {/* Body */}
          <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 12, padding: "24px 28px", marginBottom: 20 }}>
            {article.content.split("\n\n").map((para, i) => (
              <p key={i} style={{ fontSize: 14, color: "#94A3B8", lineHeight: 1.8, marginBottom: 16, margin: i === article.content.split("\n\n").length - 1 ? 0 : undefined }}>{para}</p>
            ))}
          </div>

          {/* Related links */}
          {article.relatedLinks && article.relatedLinks.length > 0 && (
            <div style={{ background: "#0a0e18", border: `1px solid ${tagColor}33`, borderLeft: `3px solid ${tagColor}`, borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: tagColor, marginBottom: 10, fontFamily: "var(--font-display)" }}>Related</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {article.relatedLinks.map((l) => (
                  <Link key={l.href} href={l.href} style={{ fontSize: 13, color: "#94A3B8", textDecoration: "none", display: "flex", alignItems: "center", gap: 6, transition: "color 0.15s" }}>
                    <span style={{ color: tagColor, fontSize: 10 }}>→</span> {l.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, position: "sticky", top: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#94A3B8", paddingBottom: 8, borderBottom: "1px solid #1e2d42", fontFamily: "var(--font-display)" }}>More Articles</div>
          {sidebar.map((a) => (
            <Link key={a.slug} href={`/news/${a.slug}`} style={{ display: "block", textDecoration: "none" }}>
              <div style={{ background: "#1E293B", border: "1px solid #1e2d42", borderRadius: 8, padding: "12px 14px", transition: "border-color 0.2s" }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: TAG_COLORS[a.tag] ?? "#FFCB05", marginBottom: 4, fontFamily: "var(--font-display)" }}>{a.tag}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.3, marginBottom: 4, fontFamily: "var(--font-display)" }}>{a.title}</div>
                <div style={{ fontSize: 11, color: "#4a5568" }}>{a.date}</div>
              </div>
            </Link>
          ))}
          <Link href="/news" style={{ display: "block", textAlign: "center", padding: "10px", background: "transparent", border: "1px solid #1e2d42", borderRadius: 8, fontSize: 12, color: "#94A3B8", textDecoration: "none", fontFamily: "var(--font-body)", transition: "all 0.2s" }}>
            All News →
          </Link>
        </div>
      </div>
    </div>
  );
}
