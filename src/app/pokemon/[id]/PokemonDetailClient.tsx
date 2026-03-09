'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PokemonDetail, TYPE_COLORS, TYPE_CHART } from '@/lib/types';
import { SMOGON_TIERS, TIER_COLORS } from '@/lib/smogon-tiers';
import { useAudio } from '@/context/AudioContext';
import MovesTab from './MovesTab';
import TcgTab from './TcgTab';
import styles from './detail.module.css';

// ── Icons ──────────────────────────────────────────────────────────────
const SpeakerIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
  </svg>
);
const MutedIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
);
const SparkleIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const SwordsIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/>
    <line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="22" x2="22" y2="16"/>
    <line x1="3" y1="21" x2="15" y2="9"/>
  </svg>
);
const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? '#f87171' : 'none'} stroke={filled ? '#f87171' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const ShareIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>
);
const ClipboardIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
);

// ── Helpers ─────────────────────────────────────────────────────────────
const STAT_ABBR: Record<string, string> = {
  hp: 'HP', attack: 'ATK', defense: 'DEF',
  'special-attack': 'SpA', 'special-defense': 'SpD', speed: 'SPD',
};

const NATURES = [
  { name: 'Adamant', mod: { attack: 1.1, 'special-attack': 0.9 } },
  { name: 'Modest', mod: { 'special-attack': 1.1, attack: 0.9 } },
  { name: 'Jolly', mod: { speed: 1.1, 'special-attack': 0.9 } },
  { name: 'Timid', mod: { speed: 1.1, attack: 0.9 } },
  { name: 'Bold', mod: { defense: 1.1, attack: 0.9 } },
  { name: 'Calm', mod: { 'special-defense': 1.1, attack: 0.9 } },
  { name: 'Careful', mod: { 'special-defense': 1.1, 'special-attack': 0.9 } },
  { name: 'Impish', mod: { defense: 1.1, 'special-attack': 0.9 } },
  { name: 'Naive', mod: { speed: 1.1, 'special-defense': 0.9 } },
  { name: 'Hasty', mod: { speed: 1.1, defense: 0.9 } },
  { name: 'Neutral', mod: {} },
];

function calcStat(base: number, statName: string, level: number, ev: number, iv: number, natureMod: number): number {
  if (statName === 'hp') return Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
  return Math.floor((Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5) * natureMod);
}

const ALL_ATTACK_TYPES = [
  'normal','fire','water','electric','grass','ice','fighting','poison',
  'ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'
];

function getDefenseMultipliers(defTypes: string[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const atkType of ALL_ATTACK_TYPES) {
    let mult = 1;
    for (const defType of defTypes) mult *= TYPE_CHART[atkType]?.[defType] ?? 1;
    result[atkType] = mult;
  }
  return result;
}

function getStatColor(value: number): string {
  if (value < 50) return '#ef4444';
  if (value < 70) return '#f97316';
  if (value < 90) return '#eab308';
  if (value < 110) return '#84cc16';
  return '#4ade80';
}

function formatFormName(name: string, baseName: string): string {
  const suffix = name.replace(baseName + '-', '');
  return suffix.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

interface PokemonFormData {
  id: number; name: string; isDefault: boolean; types: string[]; sprite: string; artwork: string;
}
interface LocationEncounterType { locationArea: string; games: string[]; }

// ── Evolution chain types & parser ──────────────────────────────────────
interface EvoTreeNode {
  id: number;
  name: string;
  sprite: string;
  condition: string;
  children: EvoTreeNode[];
}

function getEvoCondition(details: any): string {
  if (!details) return '';
  if (details.min_level) return `Lv. ${details.min_level}`;
  if (details.item) return details.item.name.replace(/-/g, ' ');
  if (details.trigger?.name === 'trade') return 'Trade';
  if (details.trigger?.name === 'level-up' && details.min_happiness) return 'Friendship';
  if (details.trigger?.name === 'level-up') return 'Level Up';
  if (details.trigger?.name === 'use-item') return details.item?.name?.replace(/-/g, ' ') ?? 'Use Item';
  return details.trigger?.name?.replace(/-/g, ' ') ?? '';
}

function buildEvoTree(node: any, condition = ''): EvoTreeNode {
  const urlParts = node.species.url.split('/').filter(Boolean);
  const id = parseInt(urlParts[urlParts.length - 1]);
  return {
    id,
    name: node.species.name,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    condition,
    children: (node.evolves_to ?? []).map((next: any) =>
      buildEvoTree(next, getEvoCondition(next.evolution_details?.[0]))
    ),
  };
}

function countEvoNodes(node: EvoTreeNode): number {
  return 1 + node.children.reduce((s, c) => s + countEvoNodes(c), 0);
}

// Flat stage-based parser for backward compat (kept for hasEvolution check)
function parseEvoChain(chain: any): EvoTreeNode {
  return buildEvoTree(chain);
}

// ── Evolution Tree Renderer ───────────────────────────────────────────────
function EvoTreeRender({ node, currentId, styles, depth }: { node: EvoTreeNode; currentId: number; styles: any; depth: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', flexWrap: 'nowrap' }}>
      <Link
        href={`/pokemon/${node.id}`}
        className={`${styles.evoNode} ${node.id === currentId ? styles.evoNodeActive : ''}`}
        style={{ flexShrink: 0 }}
      >
        {depth > 0 && node.condition && (
          <span className={styles.evoCondition}>{node.condition}</span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={node.sprite}
          alt={node.name}
          width={140}
          height={140}
          className={styles.evoSprite}
          style={{ maxWidth: '100%', objectFit: 'contain' }}
        />
        <div className={styles.evoName}>{node.name.replace(/-/g, ' ')}</div>
      </Link>
      {node.children.length > 0 && (
        <>
          <div className={styles.evoArrowBlock} style={{ flexShrink: 0 }}>
            <div className={styles.evoArrowLine} />
            <div className={styles.evoArrow}>→</div>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            alignItems: 'flex-start',
          }}>
            {node.children.map((child) => (
              <EvoTreeRender key={child.id} node={child} currentId={currentId} styles={styles} depth={depth + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

type TabKey = 'all' | 'stats' | 'moves' | 'evolution' | 'forms' | 'locations' | 'competitive' | 'tcg';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'stats', label: 'STATS' },
  { key: 'moves', label: 'MOVES' },
  { key: 'evolution', label: 'EVOLUTION' },
  { key: 'forms', label: 'FORMS' },
  { key: 'locations', label: 'LOCATIONS' },
  { key: 'competitive', label: 'COMPETITIVE' },
  { key: 'tcg', label: 'TCG CARDS' },
];

// Stat averages across all Pokémon
const STAT_AVERAGES: Record<string, number> = {
  hp: 69, attack: 79, defense: 73, 'special-attack': 72, 'special-defense': 71, speed: 68,
};

// ── Component ────────────────────────────────────────────────────────────
export default function PokemonDetailClient({ pokemon }: { pokemon: PokemonDetail }) {
  const router = useRouter();
  const [shiny, setShiny] = useState(false);
  const [showFemale, setShowFemale] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const [selectedForm, setSelectedForm] = useState<PokemonFormData | null>(null);
  const [isFav, setIsFav] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('stats');
  const [encounters, setEncounters] = useState<LocationEncounterType[]>([]);
  const [encountersLoading, setEncountersLoading] = useState(false);
  const [encountersLoaded, setEncountersLoaded] = useState(false);
  const [forms, setForms] = useState<PokemonFormData[]>([]);
  const [formsLoading, setFormsLoading] = useState(false);
  const [formsLoaded, setFormsLoaded] = useState(false);
  const [evolutionStages, setEvolutionStages] = useState<EvoTreeNode | null>(null);
  const [evolutionLoading, setEvolutionLoading] = useState(false);
  const [showdownCopied, setShowdownCopied] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [eggGroupPartners, setEggGroupPartners] = useState<{ id: number; name: string }[]>([]);
  const [eggGroupExpanded, setEggGroupExpanded] = useState(false);
  const [eggGroupLoading, setEggGroupLoading] = useState(false);
  const [eggGroupLoaded, setEggGroupLoaded] = useState(false);

  // Detail page search bar state
  const [detailSearch, setDetailSearch] = useState('');
  const [detailSearchOpen, setDetailSearchOpen] = useState(false);
  const [allPokemonNames, setAllPokemonNames] = useState<{ name: string; url: string }[]>([]);
  const detailSearchRef = useRef<HTMLDivElement>(null);

  // IV Calculator
  const [ivLevel, setIvLevel] = useState(50);
  const [ivEvs, setIvEvs] = useState<Record<string, number>>({});
  const [ivNature, setIvNature] = useState('Neutral');

  const { playPokemonCry, muted } = useAudio();

  const primaryType = pokemon.types[0] ?? 'normal';
  const typeColor = TYPE_COLORS[primaryType] ?? '#4fc3f7';
  const hasFemaleSprite = !!(pokemon.sprites.front_female && pokemon.sprites.front_female !== pokemon.sprites.front_default);
  // Derive shiny artwork for forms: official-artwork/{id}.png → official-artwork/shiny/{id}.png
  const formShinyArtwork = selectedForm?.artwork
    ? selectedForm.artwork.replace('/official-artwork/', '/official-artwork/shiny/')
    : null;

  const artwork = selectedForm
    ? (shiny && formShinyArtwork ? formShinyArtwork : selectedForm.artwork || selectedForm.sprite)
    : showFemale && hasFemaleSprite
      ? (pokemon.sprites.front_female ?? pokemon.sprites.official_artwork)
      : (shiny ? pokemon.sprites.official_artwork_shiny : pokemon.sprites.official_artwork);

  // Categorize alternate forms for toggle buttons
  const altForms = forms.filter(f => f.id !== pokemon.id);
  const formGroups = {
    mega:     altForms.filter(f => f.name.includes('-mega')),
    gmax:     altForms.filter(f => f.name.includes('-gmax')),
    alolan:   altForms.filter(f => f.name.includes('-alola')),
    galarian: altForms.filter(f => f.name.includes('-galar')),
    hisuian:  altForms.filter(f => f.name.includes('-hisui')),
    paldean:  altForms.filter(f => f.name.includes('-paldea')),
    other:    altForms.filter(f =>
      !f.name.includes('-mega') && !f.name.includes('-gmax') &&
      !f.name.includes('-alola') && !f.name.includes('-galar') &&
      !f.name.includes('-hisui') && !f.name.includes('-paldea')
    ),
  };
  const hasAltForms = altForms.length > 0;
  const tier = SMOGON_TIERS[pokemon.id];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pokeFavorites');
      if (saved) setIsFav(new Set<number>(JSON.parse(saved)).has(pokemon.id));
    } catch {}
  }, [pokemon.id]);

  // Track recently viewed
  useEffect(() => {
    try {
      const entry = {
        id: pokemon.id,
        name: pokemon.name,
        sprite: pokemon.sprites.front_default,
        type: pokemon.types[0] ?? 'normal',
      };
      const saved = localStorage.getItem('recentlyViewed');
      const list: typeof entry[] = saved ? JSON.parse(saved) : [];
      const filtered = list.filter(p => p.id !== pokemon.id);
      const next = [entry, ...filtered].slice(0, 10);
      localStorage.setItem('recentlyViewed', JSON.stringify(next));
    } catch {}
  }, [pokemon.id, pokemon.name, pokemon.sprites.front_default, pokemon.types]);

  // Pre-fetch all pokemon names for detail search
  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0')
      .then(r => r.json())
      .then(data => setAllPokemonNames(data.results ?? []))
      .catch(() => {});
  }, []);

  // Close detail search on outside click or Escape
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (detailSearchRef.current && !detailSearchRef.current.contains(e.target as Node)) {
        setDetailSearchOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailSearchOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const detailSearchResults = detailSearch.trim()
    ? allPokemonNames
        .filter(p => p.name.replace(/-/g, ' ').toLowerCase().includes(detailSearch.toLowerCase()))
        .slice(0, 8)
    : [];

  const toggleFav = () => {
    try {
      const saved = localStorage.getItem('pokeFavorites');
      const favs = new Set<number>(saved ? JSON.parse(saved) : []);
      if (favs.has(pokemon.id)) favs.delete(pokemon.id); else favs.add(pokemon.id);
      localStorage.setItem('pokeFavorites', JSON.stringify([...favs]));
      setIsFav(favs.has(pokemon.id));
    } catch {}
  };

  const loadEncounters = useCallback(async () => {
    if (encountersLoaded) return;
    setEncountersLoading(true);
    try {
      const res = await fetch(`/api/encounters?id=${pokemon.id}`);
      setEncounters(await res.json());
    } catch {}
    setEncountersLoaded(true);
    setEncountersLoading(false);
  }, [pokemon.id, encountersLoaded]);

  const loadForms = useCallback(async () => {
    if (formsLoaded) return;
    setFormsLoading(true);
    try {
      const res = await fetch(`/api/pokemon-forms?name=${pokemon.name}`);
      setForms(await res.json());
    } catch {}
    setFormsLoaded(true);
    setFormsLoading(false);
  }, [pokemon.name, formsLoaded]);

  const loadEvolution = useCallback(async () => {
    if (evolutionStages) return;
    setEvolutionLoading(true);
    try {
      const specRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemon.id}`);
      const specData = await specRes.json();
      const chainRes = await fetch(specData.evolution_chain.url);
      const chainData = await chainRes.json();
      setEvolutionStages(buildEvoTree(chainData.chain));
    } catch {}
    setEvolutionLoading(false);
  }, [pokemon.id, evolutionStages]);

  // Load forms eagerly so we can show toggles in the hero
  useEffect(() => { if (!formsLoaded) loadForms(); }, [formsLoaded, loadForms]);

  // Reset form selection when pokemon changes
  useEffect(() => { setSelectedForm(null); }, [pokemon.id]);

  useEffect(() => {
    if ((activeTab === 'locations' || activeTab === 'all') && !encountersLoaded) loadEncounters();
    if ((activeTab === 'evolution' || activeTab === 'all') && !evolutionStages) loadEvolution();
  }, [activeTab, encountersLoaded, evolutionStages, loadEncounters, loadEvolution]);

  const loadEggGroupPartners = useCallback(async () => {
    if (eggGroupLoaded || pokemon.species.eggGroups.length === 0) return;
    setEggGroupLoading(true);
    try {
      const groupName = pokemon.species.eggGroups[0];
      const r = await fetch(`https://pokeapi.co/api/v2/egg-group/${groupName}`);
      const data = await r.json();
      const partners = (data.pokemon_species as { name: string; url: string }[])
        .map(p => {
          const parts = p.url.split('/').filter(Boolean);
          return { name: p.name, id: parseInt(parts[parts.length - 1]) };
        })
        .filter(p => p.id !== pokemon.id && p.id <= 1025)
        .slice(0, 20);
      setEggGroupPartners(partners);
    } catch {}
    setEggGroupLoaded(true);
    setEggGroupLoading(false);
  }, [pokemon.id, pokemon.species.eggGroups, eggGroupLoaded]);

  const shareUrl = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    });
  };

  const copyShowdown = () => {
    const levelUpMoves = pokemon.moves
      .filter((m) => m.learnMethod === 'level-up')
      .sort((a, b) => b.level - a.level)
      .slice(0, 4)
      .map((m) => m.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
    while (levelUpMoves.length < 4) levelUpMoves.push('—');
    const ability = pokemon.abilities[0]?.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ?? '';
    const text = [
      `${pokemon.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} @ Leftovers`,
      `Ability: ${ability}`, 'Level: 50', 'Nature: Adamant', 'EVs: 252 Atk / 252 Spe / 4 HP',
      ...levelUpMoves.map((m) => `- ${m}`),
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setShowdownCopied(true);
      setTimeout(() => setShowdownCopied(false), 2000);
    });
  };

  const bst = pokemon.stats.reduce((a, s) => a + s.value, 0);
  const defMultipliers = getDefenseMultipliers(pokemon.types);
  const genderRate = pokemon.species.genderRate;
  const femaleRatio = genderRate >= 0 ? (genderRate / 8) * 100 : -1;
  const maleRatio = genderRate >= 0 ? 100 - femaleRatio : -1;
  const catchPct = pokemon.species.catchRate ? ((pokemon.species.catchRate / 255) * 100).toFixed(1) : '—';
  const selectedNature = NATURES.find((n) => n.name === ivNature) ?? NATURES[NATURES.length - 1];
  const otherForms = forms.filter((f) => f.id !== pokemon.id);

  const encountersByGame: Record<string, string[]> = {};
  for (const enc of encounters) {
    for (const game of enc.games) {
      if (!encountersByGame[game]) encountersByGame[game] = [];
      encountersByGame[game].push(enc.locationArea);
    }
  }

  return (
    <div className={styles.page}>
      {/* Share toast */}
      <div className={`${styles.toast} ${shareToast ? styles.toastVisible : ''}`}>🔗 Link copied!</div>

      {/* Nav banner */}
      <div className={styles.banner} style={{ '--typeColor': typeColor } as React.CSSProperties}>
        <div className={styles.bannerInner}>
          <div className={styles.bannerLeft}>
            <button
              onClick={() => {
                if (window.history.length <= 2) router.push('/pokedex');
                else router.back();
              }}
              className={styles.backBtn}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#e8edf5',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#4fc3f7'; e.currentTarget.style.color = '#4fc3f7'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#e8edf5'; }}
            >← Back to Pokédex</button>
            <div className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>DEX</Link>
              <span className={styles.breadcrumbSep}>›</span>
              <Link href="/pokedex" className={styles.breadcrumbLink}>Pokédex</Link>
              <span className={styles.breadcrumbSep}>›</span>
              <span className={styles.breadcrumbCurrent}>{pokemon.name.replace(/-/g, ' ')}</span>
            </div>
          </div>
          <div className={styles.bannerRight} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Detail page search bar */}
            <div ref={detailSearchRef} style={{ position: 'relative', flex: 1 }}>
              <input
                type="text"
                value={detailSearch}
                onChange={e => { setDetailSearch(e.target.value); setDetailSearchOpen(true); }}
                onFocus={() => setDetailSearchOpen(true)}
                placeholder="Search Pokémon..."
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 8,
                  padding: '6px 12px',
                  color: '#e8edf5',
                  fontSize: 13,
                  outline: 'none',
                  width: '100%',
                  minWidth: 120,
                  maxWidth: 180,
                }}
              />
              {detailSearchOpen && detailSearchResults.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: 4,
                  background: '#1a1f3a',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 10,
                  overflow: 'hidden',
                  zIndex: 999,
                  minWidth: 220,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                }}>
                  {detailSearchResults.map(p => {
                    const parts = p.url.split('/').filter(Boolean);
                    const id = parseInt(parts[parts.length - 1]);
                    return (
                      <div
                        key={p.name}
                        onClick={() => { setDetailSearch(''); setDetailSearchOpen(false); router.push(`/pokemon/${id}`); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          padding: '8px 12px', cursor: 'pointer',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(79,195,247,0.12)')}
                        onMouseLeave={e => (e.currentTarget.style.background = '')}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                          alt={p.name}
                          width={32} height={32}
                          style={{ imageRendering: 'pixelated', flexShrink: 0 }}
                        />
                        <span style={{ color: '#e8edf5', fontSize: 13, textTransform: 'capitalize' }}>
                          {p.name.replace(/-/g, ' ')}
                        </span>
                        <span style={{ color: '#4a5a6a', fontSize: 11, marginLeft: 'auto' }}>#{String(id).padStart(4, '0')}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className={styles.navBtns}>
              {pokemon.id <= 1 ? (
                <span className={styles.navBtn} style={{ opacity: 0.3, cursor: 'not-allowed' }}>← #{pokemon.id - 1}</span>
              ) : (
                <Link href={`/pokemon/${pokemon.id - 1}`} className={styles.navBtn}>← #{pokemon.id - 1}</Link>
              )}
              {pokemon.id >= 1025 ? (
                <span className={styles.navBtn} style={{ opacity: 0.3, cursor: 'not-allowed' }}>#{pokemon.id + 1} →</span>
              ) : (
                <Link href={`/pokemon/${pokemon.id + 1}`} className={styles.navBtn}>#{pokemon.id + 1} →</Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hero section */}
      <div
        className={styles.hero}
        style={{
          background: `linear-gradient(135deg, ${typeColor}22 0%, ${typeColor}08 40%, #080b12 70%)`,
        }}
      >
        <div className={styles.heroGrid}>
          {/* Left: artwork */}
          <div className={styles.heroLeft}>
            <div className={styles.artworkWrap} style={{ '--typeColor': typeColor } as React.CSSProperties}>
              {artwork ? (
                <Image
                  src={artwork}
                  alt={`Official artwork of ${pokemon.name}`}
                  width={360}
                  height={360}
                  className={styles.artwork}
                  unoptimized
                  priority
                  loading="eager"
                  style={{ filter: `drop-shadow(0 20px 40px ${typeColor}60)` }}
                />
              ) : (
                <div className={styles.artworkPlaceholder} />
              )}
            </div>
            {/* Sprite toggles */}
            <div className={styles.artworkControls}>
              {hasFemaleSprite && !selectedForm && (
                <button
                  className={`${styles.controlBtn} ${showFemale ? styles.femaleActive : ''}`}
                  onClick={() => setShowFemale((f) => !f)}
                >
                  {showFemale ? '♀ Female' : '♂ Male'}
                </button>
              )}
              <button
                className={`${styles.controlBtn} ${shiny ? styles.shinyActive : ''}`}
                onClick={() => setShiny((s) => !s)}
              >
                <SparkleIcon /> {shiny ? 'Shiny' : 'Normal'}
              </button>

              {/* Form toggles — grouped by category */}
              {hasAltForms && (
                <>
                  {/* Default button (when a form is active) */}
                  {selectedForm && (
                    <button
                      className={`${styles.controlBtn} ${styles.formActive}`}
                      onClick={() => setSelectedForm(null)}
                      style={{ borderColor: '#4fc3f7', color: '#4fc3f7', background: 'rgba(79,195,247,0.1)' }}
                    >
                      ↩ Default
                    </button>
                  )}

                  {Object.entries({
                    'Mega':     formGroups.mega,
                    'G-Max':    formGroups.gmax,
                    'Alolan':   formGroups.alolan,
                    'Galarian': formGroups.galarian,
                    'Hisuian':  formGroups.hisuian,
                    'Paldean':  formGroups.paldean,
                    'Other':    formGroups.other,
                  }).map(([label, group]) => {
                    if (group.length === 0) return null;
                    // If only 1 form in category → single toggle button
                    if (group.length === 1) {
                      const form = group[0];
                      const isActive = selectedForm?.id === form.id;
                      return (
                        <button key={label}
                          className={styles.controlBtn}
                          onClick={() => setSelectedForm(isActive ? null : form)}
                          style={isActive ? { borderColor: '#a78bfa', color: '#a78bfa', background: 'rgba(167,139,250,0.1)' } : {}}
                        >
                          {label}
                        </button>
                      );
                    }
                    // Multiple forms in category → cycle through them
                    const activeIdx = group.findIndex(f => selectedForm?.id === f.id);
                    return (
                      <button key={label}
                        className={styles.controlBtn}
                        onClick={() => {
                          const next = activeIdx === -1 ? 0 : (activeIdx + 1) % (group.length + 1);
                          setSelectedForm(next === group.length ? null : group[next]);
                        }}
                        style={activeIdx !== -1 ? { borderColor: '#a78bfa', color: '#a78bfa', background: 'rgba(167,139,250,0.1)' } : {}}
                      >
                        {label}{activeIdx !== -1 ? ` ${activeIdx + 1}/${group.length}` : ` (${group.length})`}
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          </div>

          {/* Right: info */}
          <div className={styles.heroRight}>
            <div className={styles.heroNumber}>#{String(pokemon.id).padStart(4, '0')}</div>
            <h1 className={styles.heroName}>{pokemon.name.replace(/-/g, ' ')}</h1>
            {pokemon.species.genus && (
              <div className={styles.heroGenus}>{pokemon.species.genus}</div>
            )}

            {/* Type + tier badges */}
            <div className={styles.heroBadges}>
              {pokemon.types.map((type) => (
                <span key={type} className={styles.heroTypeBadge} style={{ background: TYPE_COLORS[type] ?? '#A8A878' }}>
                  {type}
                </span>
              ))}
              {tier && (
                <span className={styles.heroTierBadge} style={{ background: TIER_COLORS[tier] ?? '#7a8aa0' }}>{tier}</span>
              )}
              {pokemon.species.isLegendary && (
                <span className={styles.heroSpecialBadge} style={{ background: 'linear-gradient(135deg,#e2b96f,#c4972b)' }}>Legendary</span>
              )}
              {pokemon.species.isMythical && (
                <span className={styles.heroSpecialBadge} style={{ background: 'linear-gradient(135deg,#c084fc,#7c3aed)' }}>Mythical</span>
              )}
            </div>

            {/* Quick stats */}
            <div className={styles.quickStats}>
              {[
                { label: 'Height', value: `${(pokemon.height / 10).toFixed(1)} m` },
                { label: 'Weight', value: `${(pokemon.weight / 10).toFixed(1)} kg` },
                { label: 'Base EXP', value: pokemon.base_experience ?? '—' },
                { label: 'Catch Rate', value: `${catchPct}%` },
              ].map((s) => (
                <div key={s.label} className={styles.quickStatCard}>
                  <div className={styles.quickStatLabel}>{s.label}</div>
                  <div className={styles.quickStatValue}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Abilities */}
            <div className={styles.abilitiesRow}>
              {pokemon.abilities.map((ab) => (
                <div key={ab.name} className={styles.abilityPill}>
                  {ab.name.replace(/-/g, ' ')}
                  {ab.isHidden && <span className={styles.hiddenLabel}>Hidden</span>}
                </div>
              ))}
            </div>

            {/* Flavor text */}
            {pokemon.species.flavorText && (
              <div className={styles.heroFlavorText}>&ldquo;{pokemon.species.flavorText}&rdquo;</div>
            )}

            {/* Action buttons */}
            <div className={styles.actionBtns}>
              <button
                className={`${styles.actionBtn} ${isFav ? styles.actionBtnFav : ''}`}
                onClick={toggleFav}
                title={isFav ? 'Remove from favorites' : 'Add to favorites'}
              >
                <HeartIcon filled={isFav} />
                {isFav ? 'Saved' : 'Favorite'}
              </button>
              <button className={styles.actionBtn} onClick={shareUrl} title="Share">
                <ShareIcon /> Share
              </button>
              <button
                className={styles.actionBtn}
                onClick={() => playPokemonCry(pokemon.id)}
                title={muted ? 'Sound muted' : 'Play cry'}
              >
                {muted ? <MutedIcon /> : <SpeakerIcon />} Cry
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab section */}
      <div className={styles.tabSection}>
        <div className={styles.tabNav}>
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
              {tab.key === 'forms' && otherForms.length > 0 && (
                <span className={styles.tabCount}>{otherForms.length + 1}</span>
              )}
            </button>
          ))}
        </div>

        <div className={styles.tabContent} key={activeTab}>

          {/* ALL TAB */}
          {activeTab === 'all' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>

              {/* Stats + Type Defense */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stats</div>
                <div className={styles.tabGrid}>
                  <div className={styles.section}>
                    <div className={styles.sectionTitle}>Base Stats</div>
                    <div className={styles.statsList}>
                      {pokemon.stats.map((stat) => (
                        <div key={stat.name} className={styles.statRow}>
                          <div className={styles.statName}>{STAT_ABBR[stat.name] ?? stat.name}</div>
                          <div className={styles.statValue}>{stat.value}</div>
                          <div className={styles.statBar}>
                            <div className={styles.statFill} style={{ width: `${Math.min(100, (stat.value / 255) * 100)}%`, background: getStatColor(stat.value) }} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className={styles.statBst}>
                      <span>Base Stat Total</span>
                      <span className={styles.bstValue}>{bst}</span>
                    </div>
                  </div>
                  <div className={styles.section}>
                    <div className={styles.sectionTitle}>Type Defense</div>
                    <div className={styles.weaknessGrid}>
                      {ALL_ATTACK_TYPES.map((t) => {
                        const mult = defMultipliers[t];
                        if (mult === 1) return null;
                        let label = `${mult}×`;
                        let color = 'rgba(255,255,255,0.08)';
                        let textColor = 'var(--text-secondary)';
                        if (mult === 0) { label = '0×'; color = '#1a2a1a'; textColor = '#4ade80'; }
                        else if (mult === 4) { color = 'rgba(239,68,68,0.2)'; textColor = '#ef4444'; }
                        else if (mult === 2) { color = 'rgba(249,115,22,0.15)'; textColor = '#f97316'; }
                        else if (mult === 0.5) { color = 'rgba(96,165,250,0.12)'; textColor = '#60a5fa'; }
                        else if (mult === 0.25) { color = 'rgba(96,165,250,0.2)'; textColor = '#93c5fd'; }
                        return (
                          <div key={t} className={styles.weaknessCell} style={{ background: color }}>
                            <span className={styles.weaknessType} style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}>{t}</span>
                            <span className={styles.weaknessMult} style={{ color: textColor }}>{label}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className={styles.weaknessNote}>Types not shown deal normal damage (1×)</div>
                  </div>
                </div>
              </div>

              {/* Moves */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Moves</div>
                <div className={styles.section}>
                  <MovesTab pokemonId={pokemon.id} />
                </div>
              </div>

              {/* Evolution */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Evolution</div>
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>Evolution Chain</div>
                  {evolutionLoading && <div className={styles.formsLoading}><div className={styles.loadingDots}><span /><span /><span /></div></div>}
                  {!evolutionLoading && evolutionStages && (
                    evolutionStages.children.length === 0
                      ? <div className={styles.noEvolution}>This Pokémon does not evolve.</div>
                      : <div style={{ overflowX: 'auto' }}><EvoTreeRender node={evolutionStages} currentId={pokemon.id} styles={styles} depth={0} /></div>
                  )}
                </div>
              </div>

              {/* Forms */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Forms &amp; Variants</div>
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>Forms &amp; Variants</div>
                  {formsLoading && <div className={styles.formsLoading}><div className={styles.loadingDots}><span /><span /><span /></div></div>}
                  {formsLoaded && forms.length <= 1 && <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No alternate forms available.</div>}
                  {formsLoaded && forms.length > 1 && (
                    <div className={styles.formsGrid}>
                      {forms.map((form) => (
                        <div key={form.id} className={`${styles.formCard} ${form.id === pokemon.id ? styles.formCardActive : ''}`}
                          onClick={() => { if (form.id !== pokemon.id) router.push(`/pokemon/${form.id}`); }}
                          style={{ cursor: form.id === pokemon.id ? 'default' : 'pointer' }}>
                          {(form.artwork || form.sprite) && (
                            <Image src={form.artwork || form.sprite} alt={form.name} width={140} height={140}
                              className={styles.formSprite} unoptimized loading="lazy"
                              style={{ maxWidth: '100%', objectFit: 'contain' }} />
                          )}
                          <div className={styles.formName}>{form.isDefault ? 'Default' : formatFormName(form.name, pokemon.name)}</div>
                          <div className={styles.formTypes}>
                            {form.types.map((t) => (
                              <span key={t} className={styles.formTypeBadge} style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}>{t}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Locations */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Locations</div>
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>Where to Catch</div>
                  {encountersLoading && <div className={styles.formsLoading}><div className={styles.loadingDots}><span /><span /><span /></div></div>}
                  {encountersLoaded && encounters.length === 0 && <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Not found in the wild — must be obtained another way.</div>}
                  {encountersLoaded && encounters.length > 0 && (
                    <div className={styles.encounterList}>
                      {Object.entries(encountersByGame).map(([game, locations]) => (
                        <div key={game} className={styles.encounterGame}>
                          <div className={styles.encounterGameName}>{game.replace(/-/g, ' ')}</div>
                          <div className={styles.encounterLocations}>
                            {locations.map((loc) => <span key={loc} className={styles.encounterLoc}>{loc}</span>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Competitive */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Competitive</div>
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>Competitive</div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
                    <Link href={`/compare?a=${pokemon.name}`} className={styles.compareLink}><SwordsIcon /> Compare</Link>
                    <button className={styles.showdownBtn} onClick={copyShowdown}><ClipboardIcon /> {showdownCopied ? 'Copied!' : 'Copy Showdown Import'}</button>
                  </div>
                  {tier && (
                    <div className={styles.tierInfo}>
                      <div className={styles.dataLabel}>Smogon Tier</div>
                      <span className={styles.tierBigBadge} style={{ background: TIER_COLORS[tier] ?? '#7a8aa0' }}>{tier}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* TCG Cards */}
              <div>
                <div className={styles.sectionTitle} style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>TCG Cards</div>
                <div className={styles.section}>
                  <TcgTab pokemonName={pokemon.name} />
                </div>
              </div>

            </div>
          )}

          {/* STATS TAB */}
          {activeTab === 'stats' && (
            <div className={styles.tabGrid}>
              <div className={styles.section}>
                <div className={styles.sectionTitle}>Base Stats</div>
                <div className={styles.statsList}>
                  {pokemon.stats.map((stat) => (
                    <div key={stat.name} className={styles.statRow}>
                      <div className={styles.statName}>{STAT_ABBR[stat.name] ?? stat.name}</div>
                      <div className={styles.statValue}>{stat.value}</div>
                      <div className={styles.statBar}>
                        <div
                          className={styles.statFill}
                          style={{ width: `${Math.min(100, (stat.value / 255) * 100)}%`, background: getStatColor(stat.value) }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.statBst}>
                  <span>Base Stat Total</span>
                  <span className={styles.bstValue}>{bst}</span>
                </div>

                {/* IV Calculator */}
                <div className={styles.ivSection}>
                  <div className={styles.sectionTitle} style={{ marginTop: 24 }}>IV Calculator</div>
                  <div className={styles.ivControls}>
                    <div className={styles.ivControl}>
                      <label className={styles.ivLabel}>Level</label>
                      <input
                        type="number" min={1} max={100} value={ivLevel}
                        onChange={(e) => setIvLevel(Math.max(1, Math.min(100, Number(e.target.value))))}
                        className={styles.ivInput}
                      />
                    </div>
                    <div className={styles.ivControl}>
                      <label className={styles.ivLabel}>Nature</label>
                      <select value={ivNature} onChange={(e) => setIvNature(e.target.value)} className={styles.ivSelect}>
                        {NATURES.map((n) => <option key={n.name} value={n.name}>{n.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.ivHint}>IVs at 31. Adjust EVs per stat:</div>
                  <div className={styles.ivStatsList}>
                    {pokemon.stats.map((stat) => {
                      const ev = ivEvs[stat.name] ?? 0;
                      const natureMod = (selectedNature.mod as Record<string, number>)[stat.name] ?? 1;
                      const finalStat = calcStat(stat.value, stat.name, ivLevel, ev, 31, natureMod);
                      return (
                        <div key={stat.name} className={styles.ivStatRow}>
                          <div className={styles.ivStatName}>{STAT_ABBR[stat.name]}</div>
                          <div className={styles.ivStatBase}>{stat.value}</div>
                          <input
                            type="range" min={0} max={252} step={4} value={ev}
                            onChange={(e) => setIvEvs((prev) => ({ ...prev, [stat.name]: Number(e.target.value) }))}
                            className={styles.ivSlider}
                            style={{ accentColor: getStatColor(stat.value) }}
                          />
                          <div className={styles.ivEvValue}>{ev} EVs</div>
                          <div className={styles.ivFinal} style={{ color: getStatColor(stat.value) }}>{finalStat}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Type defense (in stats tab) */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>Type Defense</div>
                <div className={styles.weaknessGrid}>
                  {ALL_ATTACK_TYPES.map((t) => {
                    const mult = defMultipliers[t];
                    if (mult === 1) return null;
                    let label = `${mult}×`;
                    let color = 'rgba(255,255,255,0.08)';
                    let textColor = 'var(--text-secondary)';
                    if (mult === 0) { label = '0×'; color = '#1a2a1a'; textColor = '#4ade80'; }
                    else if (mult === 4) { color = 'rgba(239,68,68,0.2)'; textColor = '#ef4444'; }
                    else if (mult === 2) { color = 'rgba(249,115,22,0.15)'; textColor = '#f97316'; }
                    else if (mult === 0.5) { color = 'rgba(96,165,250,0.12)'; textColor = '#60a5fa'; }
                    else if (mult === 0.25) { color = 'rgba(96,165,250,0.2)'; textColor = '#93c5fd'; }
                    return (
                      <div key={t} className={styles.weaknessCell} style={{ background: color }}>
                        <span className={styles.weaknessType} style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}>{t}</span>
                        <span className={styles.weaknessMult} style={{ color: textColor }}>{label}</span>
                      </div>
                    );
                  })}
                </div>
                <div className={styles.weaknessNote}>Types not shown deal normal damage (1×)</div>

                {/* Gender + Egg info */}
                <div style={{ marginTop: 20 }}>
                  <div className={styles.sectionTitle}>Gender Ratio</div>
                  {genderRate >= 0 ? (
                    <>
                      <div className={styles.genderBar}>
                        <div className={styles.genderMale} style={{ flex: maleRatio }} />
                        <div className={styles.genderFemale} style={{ flex: femaleRatio }} />
                      </div>
                      <div className={styles.genderLabels}>
                        <span>♂ {maleRatio.toFixed(1)}%</span>
                        <span>♀ {femaleRatio.toFixed(1)}%</span>
                      </div>
                    </>
                  ) : (
                    <div className={styles.genderlessLabel}>Genderless</div>
                  )}
                </div>

                {/* Quick data */}
                <div className={styles.dataGrid} style={{ marginTop: 20 }}>
                  {[
                    { label: 'Base Happiness', value: pokemon.species.baseHappiness ?? '—' },
                    { label: 'Egg Cycles', value: pokemon.species.eggCycles ?? '—' },
                    { label: 'Generation', value: pokemon.species.generation ?? '—' },
                  ].map((d) => (
                    <div key={d.label} className={styles.dataItem}>
                      <div className={styles.dataLabel}>{d.label}</div>
                      <div className={styles.dataValue}>{String(d.value)}</div>
                    </div>
                  ))}
                  {pokemon.species.eggGroups.length > 0 && (
                    <div className={styles.dataItem}>
                      <div className={styles.dataLabel}>Egg Groups</div>
                      <div className={styles.dataValue} style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>
                        {pokemon.species.eggGroups.join(', ')}
                      </div>
                    </div>
                  )}
                </div>

                {/* Breeding Partners */}
                {pokemon.species.eggGroups.length > 0 && pokemon.species.eggGroups[0] !== 'no-eggs' && (
                  <div style={{ marginTop: 16 }}>
                    <button
                      onClick={() => {
                        setEggGroupExpanded(e => !e);
                        if (!eggGroupLoaded) loadEggGroupPartners();
                      }}
                      style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#7a8a9a', cursor: 'pointer', padding: '6px 14px', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}
                    >
                      🥚 Compatible Breeding Partners {eggGroupExpanded ? '▲' : '▼'}
                    </button>
                    {eggGroupExpanded && (
                      <div style={{ marginTop: 12 }}>
                        {eggGroupLoading && <div style={{ color: '#4a5a6a', fontSize: 13 }}>Loading...</div>}
                        {eggGroupLoaded && eggGroupPartners.length === 0 && (
                          <div style={{ color: '#4a5a6a', fontSize: 13 }}>No compatible partners found.</div>
                        )}
                        {eggGroupLoaded && eggGroupPartners.length > 0 && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {eggGroupPartners.map(p => (
                              <Link key={p.id} href={`/pokemon/${p.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, textDecoration: 'none', padding: '4px 6px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)', transition: 'border-color 0.15s' }}
                                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(79,195,247,0.3)')}
                                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`} alt={p.name} width={40} height={40} style={{ imageRendering: 'pixelated' }} />
                                <span style={{ fontSize: 9, color: '#6a7a8a', textTransform: 'capitalize', textAlign: 'center', maxWidth: 52, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
                <div style={{ display: 'none' }}>{/* spacer */}</div>
                <div className={styles.dataGrid} style={{ marginTop: 0 }}>{/* hack to avoid duplicate dataGrid closing tag */}
                </div>
              </div>
            </div>
          )}

          {/* MOVES TAB */}
          {activeTab === 'moves' && (
            <div className={styles.section}>
              <MovesTab pokemonId={pokemon.id} />
            </div>
          )}

          {/* EVOLUTION TAB */}
          {activeTab === 'evolution' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Evolution Chain</div>
              {evolutionLoading && (
                <div className={styles.formsLoading}><div className={styles.loadingDots}><span /><span /><span /></div></div>
              )}
              {!evolutionLoading && evolutionStages && (
                <>
                  {evolutionStages.children.length === 0 ? (
                    <div className={styles.noEvolution}>
                      This Pokémon does not evolve.
                    </div>
                  ) : (
                    <div style={{ overflowX: 'auto' }}>
                      <EvoTreeRender node={evolutionStages} currentId={pokemon.id} styles={styles} depth={0} />
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* FORMS TAB */}
          {activeTab === 'forms' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Forms & Variants</div>
              {formsLoading && (
                <div className={styles.formsLoading}><div className={styles.loadingDots}><span /><span /><span /></div></div>
              )}
              {formsLoaded && forms.length <= 1 && (
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No alternate forms available.</div>
              )}
              {formsLoaded && forms.length > 1 && (
                <div className={styles.formsGrid}>
                  {forms.map((form) => (
                    <div
                      key={form.id}
                      className={`${styles.formCard} ${form.id === pokemon.id ? styles.formCardActive : ''}`}
                      onClick={() => { if (form.id !== pokemon.id) router.push(`/pokemon/${form.id}`); }}
                      style={{ cursor: form.id === pokemon.id ? 'default' : 'pointer' }}
                    >
                      {(form.artwork || form.sprite) && (
                        <Image
                          src={form.artwork || form.sprite}
                          alt={form.name}
                          width={140} height={140}
                          className={styles.formSprite}
                          unoptimized loading="lazy"
                          style={{ maxWidth: '100%', objectFit: 'contain' }}
                        />
                      )}
                      <div className={styles.formName}>{form.isDefault ? 'Default' : formatFormName(form.name, pokemon.name)}</div>
                      <div className={styles.formTypes}>
                        {form.types.map((t) => (
                          <span key={t} className={styles.formTypeBadge} style={{ background: TYPE_COLORS[t] ?? '#A8A878' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LOCATIONS TAB */}
          {activeTab === 'locations' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Where to Catch</div>
              {encountersLoading && (
                <div className={styles.formsLoading}><div className={styles.loadingDots}><span /><span /><span /></div></div>
              )}
              {encountersLoaded && encounters.length === 0 && (
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  Not found in the wild — must be obtained another way.
                </div>
              )}
              {encountersLoaded && encounters.length > 0 && (
                <div className={styles.encounterList}>
                  {Object.entries(encountersByGame).map(([game, locations]) => (
                    <div key={game} className={styles.encounterGame}>
                      <div className={styles.encounterGameName}>{game.replace(/-/g, ' ')}</div>
                      <div className={styles.encounterLocations}>
                        {locations.map((loc) => (
                          <span key={loc} className={styles.encounterLoc}>{loc}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* COMPETITIVE TAB */}
          {activeTab === 'competitive' && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>Competitive</div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
                <Link href={`/compare?a=${pokemon.name}`} className={styles.compareLink}>
                  <SwordsIcon /> Compare
                </Link>
                <button className={styles.showdownBtn} onClick={copyShowdown}>
                  <ClipboardIcon /> {showdownCopied ? 'Copied!' : 'Copy Showdown Import'}
                </button>
              </div>
              {tier && (
                <div className={styles.tierInfo}>
                  <div className={styles.dataLabel}>Smogon Tier</div>
                  <span className={styles.tierBigBadge} style={{ background: TIER_COLORS[tier] ?? '#7a8aa0' }}>{tier}</span>
                </div>
              )}
            </div>
          )}

          {/* TCG CARDS TAB */}
          {activeTab === 'tcg' && (
            <div className={styles.section}>
              <TcgTab pokemonName={pokemon.name} />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
