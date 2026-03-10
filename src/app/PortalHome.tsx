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

// ─── DATA ─────────────────────────────────────────────────────
const PINNED_PAGES = [
  { id: "winds-waves", label: "Winds & Waves News", href: "/winds-waves" },
  { id: "donut-maker", label: "Donut Maker", href: "/donut-maker" },
  { id: "pokeopia", label: "Pokeopia News", href: "/pokeopia" },
  { id: "frlg", label: "FireRed & LeafGreen News", href: "/frlg" },
];

const FAVORITES_DEFAULT = [
  { id: "pokedex", label: "Pokedex", href: "/pokedex" },
  { id: "tcg", label: "Cardex / TCG Library", href: "/tcg/sets" },
  { id: "team-builder", label: "Team Builder", href: "/tools/team-weakness" },
  { id: "tracker", label: "Pokedex Tracker", href: "/compare" },
  { id: "damage-calc", label: "Damage Calculator", href: "/tools/damage" },
  { id: "horizons", label: "Pokemon Horizons", href: "/horizons" },
];

const ART = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

const FORGOTTEN_FORMS = [
  { id: 720, name: "Hoopa Unbound", game: "Omega Ruby & Alpha Sapphire", desc: "Hoopa Unbound was obtainable only by using the Prison Bottle — a limited in-game item distributed via event.", sprite: `${ART}/720.png` },
  { id: 647, name: "Keldeo Resolute Form", game: "Black 2 & White 2", desc: "Transforms only after learning Secret Sword, which was available only through a now-expired in-game event.", sprite: `${ART}/647.png` },
  { id: 746, name: "Wishiwashi School Form", game: "Sun & Moon", desc: "A single, weak fish that becomes a terrifying school at level 20+. Often overlooked in competitive play.", sprite: `${ART}/746.png` },
  { id: 710, name: "Pumpkaboo Super Size", game: "X & Y", desc: "One of four size variants. Super Size has the highest HP but slowest Speed of any Pumpkaboo.", sprite: `${ART}/710.png` },
  { id: 745, name: "Lycanroc Dusk Form", game: "Ultra Sun & Ultra Moon", desc: "Evolve Rockruff with Own Tempo during the evening — a form many players missed entirely.", sprite: `${ART}/745.png` },
  { id: 774, name: "Minior Core Form", game: "Sun & Moon", desc: "Minior reveals its colorful core when HP drops below 50%. The core color is determined at catch and never changes.", sprite: `${ART}/774.png` },
  { id: 422, name: "Shellos West Sea", game: "Diamond & Pearl", desc: "East vs. West Sea Shellos differ by location in Sinnoh — regional variants before they were mainstream.", sprite: `${ART}/422.png` },
  { id: 744, name: "Rockruff Own Tempo", game: "Ultra Sun & Ultra Moon", desc: "The rarest Rockruff — obtained via special distribution event. Only this Rockruff can evolve into Lycanroc Dusk Form.", sprite: `${ART}/744.png` },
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

const WW_BASE = "https://windswaves.pokemon.com/_images/feb_27_2026";

const WW_NEWS = [
  { tag: "Starters", title: "First Partner Pokemon Revealed — Browt, Pombon & Gecqua", desc: "Three brand-new starter Pokemon officially unveiled for the 10th generation.", date: "Feb 27, 2026", img: `${WW_BASE}/p05_01.png` },
  { tag: "Gameplay", title: "Open-World Island Sailing Confirmed", desc: "Traverse massive oceanic regions with a fully controllable sailboat between 8+ islands.", date: "Feb 27, 2026", img: `${WW_BASE}/p03_02.png` },
  { tag: "Characters", title: "Version-Exclusive Trainers Revealed", desc: "Meet the two new protagonists — their outfits differ between Pokemon Winds and Pokemon Waves.", date: "Feb 27, 2026", img: `${WW_BASE}/p04_01.png` },
];

const WW_CHARACTERS = [
  { name: "Maren", role: "Rival" },
  { name: "Prof. Coral", role: "Professor" },
  { name: "Lena", role: "Partner" },
  { name: "Captain Rex", role: "Sea Captain" },
  { name: "Kira", role: "Gym Leader" },
];

const POKEOPIA_NEWS = [
  { tag: "Pokeopia", title: "Pokemon Pokeopia — City-Building Meets Pokemon Battles", desc: "Build your dream Pokemon city, attract Pokemon residents, and defend it from rival trainers.", date: "Feb 20, 2025" },
  { tag: "Update", title: "Pokeopia Season 2 — New Districts Added", desc: "New beach district, industrial quarter, and festival grounds added in the Season 2 content drop.", date: "Feb 18, 2025" },
  { tag: "Event", title: "Pokeopia Valentine's Festival — Limited Pokemon", desc: "Luvdisc, Sylveon, and Gardevoir featured in the limited Valentine's event through Feb 28.", date: "Feb 14, 2025" },
];

const LATEST_NEWS = [
  { day: "27", month: "Feb", tag: "Winds & Waves", title: "Pokemon Winds & Waves Officially Announced", desc: "The 10th generation of Pokemon is here — two versions, new starters, and a 2027 release on Switch 2.", slug: "winds-waves-announced" },
  { day: "7", month: "Mar", tag: "TCG", title: "New TCG Set 'Tidal Surge' Revealed — 200+ Cards", desc: "12 new ex cards, 4 VMAX reprints, and a golden Lugia illustration rare confirmed.", slug: "tidal-surge-tcg-revealed" },
  { day: "6", month: "Mar", tag: "Horizons", title: "Pokemon Horizons Season 2 Episode List Leaked", desc: "A full episode list has leaked, hinting at the return of a fan-favorite character.", slug: "horizons-season-2-leaked" },
  { day: "27", month: "Feb", tag: "FireRed / LeafGreen", title: "FireRed & LeafGreen Available Now on Nintendo Switch", desc: "The classic Kanto remakes launched on Nintendo eShop on Pokemon Day as a surprise reveal.", slug: "firered-leafgreen-switch-release" },
  { day: "4", month: "Mar", tag: "Pokeopia", title: "Pokeopia x Pokemon GO Crossover Event Announced", desc: "Special GO event lets you transfer city Pokemon to Pokeopia — event runs April 1-15.", slug: "pokeopia-go-crossover" },
  { day: "3", month: "Mar", tag: "Competitive", title: "VGC 2026 Spring Invitational Results — Top 8 Teams", desc: "Miraidon and Chien-Pao dominate the Top 8 at the Spring Invitational in Charlotte, NC.", slug: "vgc-2026-spring-invitational" },
  { day: "2", month: "Mar", tag: "Winds & Waves", title: "Winds & Waves Pre-Order Bonuses Revealed", desc: "Pre-order bonuses include a shiny Starter, a special Poke Ball set, and a digital artbook.", slug: "winds-waves-preorder-bonuses" },
  { day: "1", month: "Mar", tag: "TCG", title: "Tidal Surge Pre-Release Dates Announced — April 18-21", desc: "Local game stores worldwide can now sign up to host the Tidal Surge Pre-Release event.", slug: "tidal-surge-prerelease-dates" },
];

const WW_QUICKLINKS = [
  { label: "Reveal Trailer", href: "/winds-waves#trailer" },
  { label: "New Pokemon", href: "/winds-waves#pokemon" },
  { label: "Region Map", href: "/winds-waves#region" },
  { label: "Starters", href: "/winds-waves#starters" },
  { label: "Pre-Order", href: "/winds-waves#preorder" },
  { label: "Pikachu Forms", href: "/winds-waves#pikachu" },
];

const POKEOPIA_QUICKLINKS = [
  { label: "City Builder", href: "/pokeopia" },
  { label: "Pokemon Residents", href: "/pokeopia#residents" },
  { label: "Season 2", href: "/pokeopia#season2" },
  { label: "Leaderboard", href: "/pokeopia#leaderboard" },
  { label: "Events", href: "/pokeopia#events" },
  { label: "Item Shop", href: "/pokeopia#shop" },
];

// ─── SEED HELPERS ─────────────────────────────────────────────
function seededRandom(seed: number) { const x = Math.sin(seed) * 10000; return x - Math.floor(x); }
function getTodaySeed() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }

// ─── ICONS (SVG, no emojis) ───────────────────────────────────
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
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#1a1a1a" stroke="none">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);
const BookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);
const LayersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
  </svg>
);
const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const ZapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const MapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
  </svg>
);
const RulerIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.3 8.7 8.7 21.3c-1 1-2.5 1-3.4 0l-2.6-2.6c-1-1-1-2.5 0-3.4L15.3 2.7c1-1 2.5-1 3.4 0l2.6 2.6c1 1 1 2.5 0 3.4Z"/><path d="m7.5 10.5 2 2"/><path d="m10.5 7.5 2 2"/><path d="m13.5 4.5 2 2"/><path d="m4.5 13.5 2 2"/>
  </svg>
);
const SwordIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const GridIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);
const PackageIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);
const ScaleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="3" x2="12" y2="21"/><path d="M3 6l9-3 9 3"/><path d="M3 6l4 8H-1"/><path d="M21 6l4 8H17"/><line x1="3" y1="21" x2="21" y2="21"/>
  </svg>
);
const CheckSquareIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
  </svg>
);
const TvIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>
  </svg>
);
const NewspaperIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0-1.414.586A2 2 0 0 0 4 22zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6z"/>
  </svg>
);
const CreditCardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);
const SunriseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/>
  </svg>
);
const WavesIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
  </svg>
);
const CityIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>
  </svg>
);
const FireIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
  </svg>
);
const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);
const DoughnutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>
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
    saveFavorites(favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]);
  };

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
        sprite: data.sprites.other["official-artwork"].front_default || data.sprites.front_default,
      });
    } catch {}
    setPodLoading(false);
  }, []);

  useEffect(() => { fetchPOD(); }, [fetchPOD]);

  const seed = getTodaySeed();
  const forgottenIdx = Math.floor(seededRandom(seed + 1) * FORGOTTEN_FORMS.length);
  const forgottenForm = FORGOTTEN_FORMS[forgottenIdx];

  return (
    <div className={styles.portal}>
      {/* ─── TOP BAR ─── */}
      <header className={styles.topBar}>
        <Link href="/" className={styles.topBarLogo}>
          <span className={styles.topBarLogoText}>PokePortal</span>
          <span className={styles.topBarVersion}>v3</span>
        </Link>
        <div className={styles.topBarSearch}>
          <span className={styles.topBarSearchIcon}><SearchIcon /></span>
          <input
            className={styles.topBarSearchInput}
            placeholder="Search Pokemon, news, tools..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const val = (e.target as HTMLInputElement).value.trim();
                if (val) window.location.href = `/pokedex?q=${encodeURIComponent(val)}`;
              }
            }}
          />
        </div>
        <div className={styles.topBarActions}>
          <Link href="/pokedex" className={styles.topBarBtn}>Pokedex</Link>
          <Link href="/tcg/sets" className={styles.topBarBtn}>TCG</Link>
          <Link href="/tools/damage" className={styles.topBarBtn}>Tools</Link>
          <Link href="/favorites" className={styles.topBarBtn}>Favorites</Link>
        </div>
      </header>

      {/* ─── LEFT SIDEBAR ─── */}
      <aside className={styles.sidebar}>
        <div className={styles.sideSection}>
          <div className={styles.sideSectionHeader}>
            <PinIcon /> Pinned
          </div>
          {PINNED_PAGES.map((p) => (
            <Link key={p.id} href={p.href} className={`${styles.sideLink} ${p.id === "winds-waves" ? styles.sideLinkWW : p.id === "pokeopia" ? styles.sideLinkPO : p.id === "frlg" ? styles.sideLinkFRLG : ""}`}>
              <span className={styles.sideLinkIcon}>
                {p.id === "winds-waves" && <WavesIcon />}
                {p.id === "donut-maker" && <DoughnutIcon />}
                {p.id === "pokeopia" && <CityIcon />}
                {p.id === "frlg" && <FireIcon />}
              </span>
              <span className={styles.sideLinkText}>{p.label}</span>
              <span className={styles.sideLinkNew}>NEW</span>
            </Link>
          ))}
        </div>

        <div className={styles.sideDivider} />

        <div className={styles.sideSection}>
          <div className={styles.sideSectionHeader}>
            <StarIcon /> Favorites
          </div>
          {FAVORITES_DEFAULT.map((f) => {
            const isStarred = favorites.includes(f.id);
            return (
              <div key={f.id} className={styles.sideLink} onClick={() => window.location.href = f.href} style={{ cursor: "pointer" }}>
                <span className={styles.sideLinkIcon}>
                  {f.id === "pokedex" && <BookIcon />}
                  {f.id === "tcg" && <CreditCardIcon />}
                  {f.id === "team-builder" && <ShieldIcon />}
                  {f.id === "tracker" && <CheckSquareIcon />}
                  {f.id === "damage-calc" && <SwordIcon />}
                  {f.id === "horizons" && <TvIcon />}
                </span>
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

        <div className={styles.sideSection}>
          <div className={styles.sideSectionHeader}>Quick Nav</div>
          <Link href="/pokedex" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><BookIcon /></span>
            <span className={styles.sideLinkText}>All Pokemon</span>
            <span className={styles.sideLinkBadge}>1025</span>
          </Link>
          <Link href="/moves" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><ZapIcon /></span>
            <span className={styles.sideLinkText}>Moves</span>
          </Link>
          <Link href="/items" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><PackageIcon /></span>
            <span className={styles.sideLinkText}>Items</span>
          </Link>
          <Link href="/abilities" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><LayersIcon /></span>
            <span className={styles.sideLinkText}>Abilities</span>
          </Link>
          <Link href="/type-chart" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><GridIcon /></span>
            <span className={styles.sideLinkText}>Type Chart</span>
          </Link>
          <Link href="/size-chart" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><RulerIcon /></span>
            <span className={styles.sideLinkText}>Size Chart</span>
          </Link>
          <Link href="/speed-tiers" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><ZapIcon /></span>
            <span className={styles.sideLinkText}>Speed Tiers</span>
          </Link>
          <Link href="/compare" className={styles.sideLink}>
            <span className={styles.sideLinkIcon}><ScaleIcon /></span>
            <span className={styles.sideLinkText}>Compare</span>
          </Link>
        </div>
      </aside>

      {/* ─── MAIN FEED ─── */}
      <main className={styles.main}>

        {/* ── HERO BANNER ── */}
        <div className={styles.heroBanner} onClick={() => setVideoOpen(true)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${WW_BASE}/p03_01.png`} alt="Pokemon Winds & Waves" className={styles.heroBannerBg} />
          <div className={styles.heroBannerOverlay} />
          <div className={styles.heroBannerContent}>
            <div className={styles.heroBannerEyebrow}>
              <span className={styles.heroBannerLive}>NEW ANNOUNCEMENT</span>
              <span className={styles.heroBannerDate}>Feb 27, 2026 · Pokemon Day</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${WW_BASE}/logos_en_horizontal.png`} alt="Pokemon Winds & Waves" className={styles.heroBannerLogo} />
            <p className={styles.heroBannerDesc}>The next generation of Pokemon arrives on Nintendo Switch 2 in 2027. Open world, ocean exploration, brand-new starters.</p>
            <div className={styles.heroBannerActions}>
              <span className={styles.heroBannerCta}>
                <PlayIcon />
                Watch Reveal Trailer
              </span>
              <Link href="/winds-waves" className={styles.heroBannerLink} onClick={(e) => e.stopPropagation()}>
                Full Game Page <ArrowRight />
              </Link>
            </div>
          </div>
        </div>

        {/* WINDS & WAVES */}
        <section className={styles.newsSection} id="winds-waves" style={{ "--section-accent": "#3B4CCA" } as React.CSSProperties}>
          <div className={styles.newsSectionHeader}>
            <div className={styles.newsSectionTitle}>
              <div className={styles.newsSectionTitleIcon} style={{ background: "rgba(59,76,202,0.15)", boxShadow: "0 0 12px rgba(59,76,202,0.25)" }}>
                <WavesIcon />
              </div>
              <span className={styles.newsSectionTitleText}>Pokemon Winds &amp; Waves</span>
              <span className={`${styles.newsSectionBadge} ${styles.badgeNew}`}>NEW</span>
            </div>
            <Link href="/winds-waves" className={styles.seeAllLink}>See all <ArrowRight /></Link>
          </div>

          {/* Quick links */}
          <div className={styles.quickLinks}>
            {WW_QUICKLINKS.map((l) => (
              <Link key={l.label} href={l.href} className={styles.quickLink}>{l.label}</Link>
            ))}
          </div>

          {/* Starters group showcase */}
          <div style={{ marginBottom: 16 }}>
            <div className={styles.subSectionLabel}>Meet the Starters</div>
            <Link href="/winds-waves#starters" className={styles.startersGroupCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ww-starters-group.jpg" alt="Browt, Pombon, and Gecqua" className={styles.startersGroupImg} />
              <div className={styles.startersGroupOverlay}>
                <div className={styles.startersGroupTitle}>Browt · Pombon · Gecqua</div>
                <div className={styles.startersGroupSub}>Choose your first partner Pokemon</div>
              </div>
            </Link>
          </div>

          {/* Characters */}
          <div style={{ marginBottom: 16 }}>
            <div className={styles.subSectionLabel}>Characters</div>
            <div className={styles.charStrip}>
              {WW_CHARACTERS.map((c) => (
                <div key={c.name} className={styles.charCard}>
                  <div className={styles.charAvatarPlaceholder}><UsersIcon /></div>
                  <div className={styles.charName}>{c.name}</div>
                  <div className={styles.charRole}>{c.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Related articles with real images */}
          <div className={styles.subSectionLabel}>Related Articles</div>
          <div className={styles.newsGrid}>
            {WW_NEWS.map((n) => (
              <Link key={n.title} href="/winds-waves" className={styles.newsCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.img} alt={n.title} className={styles.newsCardThumb} />
                <div className={styles.newsCardBody}>
                  <div className={styles.newsCardTag}>{n.tag}</div>
                  <div className={styles.newsCardTitle}>{n.title}</div>
                  <div className={styles.newsCardDesc}>{n.desc}</div>
                  <div className={styles.newsCardDate}>{n.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* POKEOPIA */}
        <section className={styles.newsSection} id="pokeopia">
          <div className={styles.newsSectionHeader} style={{ "--section-accent": "#78C850" } as React.CSSProperties}>
            <div className={styles.newsSectionTitle}>
              <div className={styles.newsSectionTitleIcon} style={{ background: "rgba(120,200,80,0.15)", boxShadow: "0 0 12px rgba(120,200,80,0.2)" }}>
                <CityIcon />
              </div>
              <span className={styles.newsSectionTitleText}>Pokemon Pokeopia</span>
              <span className={`${styles.newsSectionBadge} ${styles.badgeLive}`}>LIVE</span>
            </div>
            <Link href="/pokeopia" className={styles.seeAllLink}>See all <ArrowRight /></Link>
          </div>

          <div className={styles.quickLinks}>
            {POKEOPIA_QUICKLINKS.map((l) => (
              <Link key={l.label} href={l.href} className={styles.quickLink}>{l.label}</Link>
            ))}
          </div>

          <div className={styles.newsGrid}>
            {POKEOPIA_NEWS.map((n) => (
              <Link key={n.title} href="/pokeopia" className={styles.newsCard}>
                <div className={styles.newsCardThumbPlaceholder}><CityIcon /></div>
                <div className={styles.newsCardBody}>
                  <div className={styles.newsCardTag}>{n.tag}</div>
                  <div className={styles.newsCardTitle}>{n.title}</div>
                  <div className={styles.newsCardDesc}>{n.desc}</div>
                  <div className={styles.newsCardDate}>{n.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* LATEST NEWS */}
        <section className={styles.newsSection}>
          <div className={styles.newsSectionHeader} style={{ "--section-accent": "#FFCB05" } as React.CSSProperties}>
            <div className={styles.newsSectionTitle}>
              <div className={styles.newsSectionTitleIcon} style={{ background: "rgba(255,203,5,0.12)", boxShadow: "0 0 12px rgba(255,203,5,0.18)" }}>
                <NewspaperIcon />
              </div>
              <span className={styles.newsSectionTitleText}>Latest News</span>
            </div>
            <Link href="/news" className={styles.seeAllLink}>All News <ArrowRight /></Link>
          </div>
          <div className={styles.latestNewsList}>
            {LATEST_NEWS.map((n, i) => (
              <Link key={i} href={`/news/${n.slug}`} className={styles.latestNewsItem} style={{ textDecoration: "none" }}>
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
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* ─── RIGHT PANEL ─── */}
      <aside className={styles.rightPanel}>

        {/* Pokemon of the Day */}
        <div className={`${styles.widget} ${styles.podPanel}`}>
          <div className={`${styles.widgetHeader} ${styles.widgetHeaderPOD}`}>
            <span className={styles.widgetTitle}>Pokemon of the Day</span>
            <button className={styles.widgetRefresh} onClick={() => fetchPOD(Math.random() * 999999 | 0)} title="New Pokemon">
              <RefreshIcon />
            </button>
          </div>
          {podLoading ? (
            <div style={{ padding: "0 14px 16px" }}>
              <div className={`${styles.skeleton} ${styles.skeletonSpriteCircle}`} />
              <div className={`${styles.skeleton} ${styles.skeletonText}`} style={{ width: "60%", margin: "0 auto 8px" }} />
              <div className={`${styles.skeleton} ${styles.skeletonText}`} style={{ width: "40%", margin: "0 auto 8px" }} />
            </div>
          ) : pod ? (
            <>
              <div className={styles.podSpriteStage}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pod.sprite} alt={pod.name} className={styles.podSprite} />
              </div>
              <div className={styles.podBody}>
                <div className={styles.podName}>{pod.name}</div>
                <div className={styles.podNumber}>#{String(pod.id).padStart(4, "0")}</div>
                <div className={styles.podTypes}>
                  {pod.types.map((t) => (
                    <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? "#888" }}>{t}</span>
                  ))}
                </div>
                <div className={styles.podStats}>
                  <div className={styles.podStatRow}>
                    <span className={styles.podStatLabel}>HP</span>
                    <div className={styles.podStatBar}><div className={styles.podStatBarFill} style={{ width: `${Math.min(100, pod.hp / 255 * 100)}%` }} /></div>
                    <span className={styles.podStatVal}>{pod.hp}</span>
                  </div>
                  <div className={styles.podStatRow}>
                    <span className={styles.podStatLabel}>ATK</span>
                    <div className={styles.podStatBar}><div className={`${styles.podStatBarFill} ${styles.podStatBarFillAtk}`} style={{ width: `${Math.min(100, pod.atk / 255 * 100)}%` }} /></div>
                    <span className={styles.podStatVal}>{pod.atk}</span>
                  </div>
                  <div className={styles.podStatRow}>
                    <span className={styles.podStatLabel}>SPD</span>
                    <div className={styles.podStatBar}><div className={`${styles.podStatBarFill} ${styles.podStatBarFillSpd}`} style={{ width: `${Math.min(100, pod.spd / 255 * 100)}%` }} /></div>
                    <span className={styles.podStatVal}>{pod.spd}</span>
                  </div>
                </div>
                <Link href={`/pokemon/${pod.id}`} className={styles.podViewBtn}>View in Pokédex</Link>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "20px", color: "#94A3B8", fontSize: 13 }}>Failed to load</div>
          )}
        </div>

        {/* Forgotten Form */}
        <div className={`${styles.widget} ${styles.forgottenPanel}`}>
          <div className={`${styles.widgetHeader} ${styles.widgetHeaderFF}`}>
            <span className={styles.widgetTitle}>Forgotten Form of the Day</span>
          </div>
          <div className={styles.forgottenBody}>
            <div className={styles.forgottenIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/>
              </svg>
            </div>
            <div className={styles.forgottenTitle}>Database Coming Soon</div>
            <div className={styles.forgottenDesc}>A curated database of forgotten forms is being assembled. Check back soon.</div>
          </div>
        </div>

        {/* Card of the Day */}
        <div className={`${styles.widget} ${styles.codPanel}`}>
          <div className={`${styles.widgetHeader} ${styles.widgetHeaderCOD}`}>
            <span className={styles.widgetTitle}>Card of the Day</span>
          </div>
          <div className={styles.codBody}>
            <div className={styles.codDisplayCase}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.pokemontcg.io/sv1/1.png" alt="Card of the Day" className={styles.codCardImg} />
            </div>
            <div className={styles.codCardName}>Venusaur ex</div>
            <div className={styles.codCardSet}>Scarlet &amp; Violet #001/198</div>
            <Link href="/tcg/sets" className={styles.podViewBtn}>Browse TCG Sets</Link>
          </div>
        </div>
      </aside>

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

