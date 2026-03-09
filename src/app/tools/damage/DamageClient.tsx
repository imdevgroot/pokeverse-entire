'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import { TYPE_COLORS, TYPE_CHART } from '@/lib/types';
import styles from './damage.module.css';

// ─── CONSTANTS ──────────────────────────────────────────────────────────────

const ALL_25_NATURES = [
  { name: 'Hardy',   plus: null,              minus: null },
  { name: 'Lonely',  plus: 'attack',          minus: 'defense' },
  { name: 'Brave',   plus: 'attack',          minus: 'speed' },
  { name: 'Adamant', plus: 'attack',          minus: 'special-attack' },
  { name: 'Naughty', plus: 'attack',          minus: 'special-defense' },
  { name: 'Bold',    plus: 'defense',         minus: 'attack' },
  { name: 'Docile',  plus: null,              minus: null },
  { name: 'Relaxed', plus: 'defense',         minus: 'speed' },
  { name: 'Impish',  plus: 'defense',         minus: 'special-attack' },
  { name: 'Lax',     plus: 'defense',         minus: 'special-defense' },
  { name: 'Timid',   plus: 'speed',           minus: 'attack' },
  { name: 'Hasty',   plus: 'speed',           minus: 'defense' },
  { name: 'Serious', plus: null,              minus: null },
  { name: 'Jolly',   plus: 'speed',           minus: 'special-attack' },
  { name: 'Naive',   plus: 'speed',           minus: 'special-defense' },
  { name: 'Modest',  plus: 'special-attack',  minus: 'attack' },
  { name: 'Mild',    plus: 'special-attack',  minus: 'defense' },
  { name: 'Quiet',   plus: 'special-attack',  minus: 'speed' },
  { name: 'Bashful', plus: null,              minus: null },
  { name: 'Rash',    plus: 'special-attack',  minus: 'special-defense' },
  { name: 'Calm',    plus: 'special-defense', minus: 'attack' },
  { name: 'Gentle',  plus: 'special-defense', minus: 'defense' },
  { name: 'Sassy',   plus: 'special-defense', minus: 'speed' },
  { name: 'Careful', plus: 'special-defense', minus: 'special-attack' },
  { name: 'Quirky',  plus: null,              minus: null },
];

const STAT_KEYS = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'] as const;
type StatKey = typeof STAT_KEYS[number];

const STAT_SHORT: Record<StatKey, string> = {
  hp: 'HP', attack: 'Atk', defense: 'Def',
  'special-attack': 'SpA', 'special-defense': 'SpD', speed: 'Spe',
};

const WEATHER_OPTIONS = [
  { id: 'none',  label: 'None', icon: '☀️' },
  { id: 'sun',   label: 'Sun',  icon: '🌞' },
  { id: 'rain',  label: 'Rain', icon: '🌧️' },
  { id: 'sand',  label: 'Sand', icon: '🌪️' },
  { id: 'snow',  label: 'Snow', icon: '❄️' },
];

const TERRAIN_OPTIONS = [
  { id: 'none',      label: 'None',     icon: '⬜' },
  { id: 'electric',  label: 'Electric', icon: '⚡' },
  { id: 'grassy',    label: 'Grassy',   icon: '🌿' },
  { id: 'misty',     label: 'Misty',    icon: '🌫️' },
  { id: 'psychic',   label: 'Psychic',  icon: '🔮' },
];

// Items with damage modifier effects
const DAMAGE_ITEMS: { name: string; label: string; atkMult?: number; defMult?: number; type?: string; note: string }[] = [
  { name: 'choice-band',    label: 'Choice Band',    atkMult: 1.5,  note: '×1.5 Atk (Physical)' },
  { name: 'choice-specs',   label: 'Choice Specs',   atkMult: 1.5,  note: '×1.5 SpA (Special)' },
  { name: 'life-orb',       label: 'Life Orb',       atkMult: 1.3,  note: '×1.3 damage' },
  { name: 'expert-belt',    label: 'Expert Belt',    atkMult: 1.2,  note: '×1.2 super-effective' },
  { name: 'muscle-band',    label: 'Muscle Band',    atkMult: 1.1,  note: '×1.1 Physical' },
  { name: 'wise-glasses',   label: 'Wise Glasses',   atkMult: 1.1,  note: '×1.1 Special' },
  { name: 'charcoal',       label: 'Charcoal',       atkMult: 1.2,  type: 'fire',     note: '×1.2 Fire' },
  { name: 'mystic-water',   label: 'Mystic Water',   atkMult: 1.2,  type: 'water',    note: '×1.2 Water' },
  { name: 'miracle-seed',   label: 'Miracle Seed',   atkMult: 1.2,  type: 'grass',    note: '×1.2 Grass' },
  { name: 'magnet',         label: 'Magnet',         atkMult: 1.2,  type: 'electric', note: '×1.2 Electric' },
  { name: 'twisted-spoon',  label: 'Twisted Spoon',  atkMult: 1.2,  type: 'psychic',  note: '×1.2 Psychic' },
  { name: 'nevermeltice',   label: 'Never-Melt Ice', atkMult: 1.2,  type: 'ice',      note: '×1.2 Ice' },
  { name: 'dragon-fang',    label: 'Dragon Fang',    atkMult: 1.2,  type: 'dragon',   note: '×1.2 Dragon' },
  { name: 'black-glasses',  label: 'Black Glasses',  atkMult: 1.2,  type: 'dark',     note: '×1.2 Dark' },
  { name: 'metal-coat',     label: 'Metal Coat',     atkMult: 1.2,  type: 'steel',    note: '×1.2 Steel' },
  { name: 'soft-sand',      label: 'Soft Sand',      atkMult: 1.2,  type: 'ground',   note: '×1.2 Ground' },
  { name: 'hard-stone',     label: 'Hard Stone',     atkMult: 1.2,  type: 'rock',     note: '×1.2 Rock' },
  { name: 'silver-powder',  label: 'Silver Powder',  atkMult: 1.2,  type: 'bug',      note: '×1.2 Bug' },
  { name: 'spell-tag',      label: 'Spell Tag',      atkMult: 1.2,  type: 'ghost',    note: '×1.2 Ghost' },
  { name: 'sharp-beak',     label: 'Sharp Beak',     atkMult: 1.2,  type: 'flying',   note: '×1.2 Flying' },
  { name: 'poison-barb',    label: 'Poison Barb',    atkMult: 1.2,  type: 'poison',   note: '×1.2 Poison' },
  { name: 'black-belt',     label: 'Black Belt',     atkMult: 1.2,  type: 'fighting', note: '×1.2 Fighting' },
  { name: 'silk-scarf',     label: 'Silk Scarf',     atkMult: 1.2,  type: 'normal',   note: '×1.2 Normal' },
  { name: 'pink-bow',       label: 'Pink Bow',       atkMult: 1.2,  type: 'fairy',    note: '×1.2 Fairy' },
  { name: 'assault-vest',   label: 'Assault Vest',   defMult: 1.5,  note: '×1.5 SpD (defender)' },
  { name: 'eviolite',       label: 'Eviolite',       defMult: 1.5,  note: '×1.5 Def/SpD (not fully evolved)' },
  { name: 'none',           label: 'No Item',        note: 'No held item' },
];

// Abilities with calc effects
const ABILITY_EFFECTS: Record<string, { mult?: number; note: string; category?: 'physical'|'special'|'all'; condition?: string }> = {
  'huge-power':    { mult: 2.0, note: '×2 Atk', category: 'physical' },
  'pure-power':    { mult: 2.0, note: '×2 Atk', category: 'physical' },
  'gorilla-tactics': { mult: 1.5, note: '×1.5 Atk', category: 'physical' },
  'adaptability':  { note: 'STAB → ×2', condition: 'adaptability' },
  'technician':    { note: '×1.5 if power ≤60', condition: 'technician' },
  'tough-claws':   { mult: 1.3, note: '×1.3 contact moves' },
  'sheer-force':   { mult: 1.3, note: '×1.3 (removes secondary)' },
  'iron-fist':     { mult: 1.2, note: '×1.2 punching moves' },
  'reckless':      { mult: 1.2, note: '×1.2 recoil moves' },
  'strong-jaw':    { mult: 1.5, note: '×1.5 biting moves' },
  'mega-launcher': { mult: 1.5, note: '×1.5 pulse moves' },
  'sniper':        { mult: 1.5, note: '×1.5 critical hits' },
  'sand-force':    { mult: 1.3, note: '×1.3 Rock/Steel/Ground in Sand' },
  'torrent':       { mult: 1.5, note: '×1.5 Water at ≤⅓ HP' },
  'blaze':         { mult: 1.5, note: '×1.5 Fire at ≤⅓ HP' },
  'overgrow':      { mult: 1.5, note: '×1.5 Grass at ≤⅓ HP' },
  'swarm':         { mult: 1.5, note: '×1.5 Bug at ≤⅓ HP' },
  'thick-fat':     { mult: 0.5, note: '×0.5 Fire/Ice (defender)', category: 'all' },
  'wonder-guard':  { mult: 0, note: 'Only SE hits (defender)' },
  'levitate':      { note: 'Immune to Ground (defender)' },
  'flash-fire':    { note: 'Immune to Fire, ×1.5 Fire after' },
};

// ─── TYPES ──────────────────────────────────────────────────────────────────

interface PokemonListEntry { id: number; name: string; }

interface PokemonData {
  id: number;
  name: string;
  types: string[];
  stats: Record<StatKey, number>;
  abilities: { name: string; isHidden: boolean }[];
  moves: string[];
}

interface MoveData {
  name: string;
  power: number | null;
  category: 'physical' | 'special' | 'status';
  type: string;
}

interface PanelState {
  pokemon: PokemonData | null;
  level: number;
  nature: string;
  ivs: Record<StatKey, number>;
  evs: Record<StatKey, number>;
  boosts: Record<StatKey, number>;
  ability: string;
  item: string;
  isBurned: boolean;
  isShiny: boolean;
  hasSubstitute: boolean;
  lightScreen: boolean;
  reflect: boolean;
  currentHP: number;
}

interface FieldState {
  weather: string;
  terrain: string;
  trickRoom: boolean;
  gen: number;
  format: 'singles' | 'doubles';
  criticalHit: boolean;
  flashFireActive: boolean;
}

// ─── UTILITY FUNCTIONS ──────────────────────────────────────────────────────

function defaultIVs(): Record<StatKey, number> {
  return { hp: 31, attack: 31, defense: 31, 'special-attack': 31, 'special-defense': 31, speed: 31 };
}
function defaultEVs(): Record<StatKey, number> {
  return { hp: 0, attack: 0, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 0 };
}
function defaultBoosts(): Record<StatKey, number> {
  return { hp: 0, attack: 0, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 0 };
}

function calcStat(base: number, stat: StatKey, iv: number, ev: number, level: number, natureMod: number): number {
  if (stat === 'hp') {
    return Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
  }
  return Math.floor((Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5) * natureMod);
}

function getNatureMod(nature: string, stat: StatKey): number {
  const n = ALL_25_NATURES.find(x => x.name === nature);
  if (!n) return 1.0;
  if (n.plus === stat) return 1.1;
  if (n.minus === stat) return 0.9;
  return 1.0;
}

function applyBoostMult(boost: number): number {
  if (boost >= 0) return (2 + boost) / 2;
  return 2 / (2 - boost);
}

function getTypeEffMult(moveType: string, defTypes: string[]): number {
  let mult = 1;
  for (const dt of defTypes) {
    mult *= TYPE_CHART[moveType]?.[dt] ?? 1;
  }
  return mult;
}

function getWeatherMult(weather: string, moveType: string, gen: number): number {
  if (weather === 'sun') {
    if (moveType === 'fire') return 1.5;
    if (moveType === 'water') return 0.5;
  }
  if (weather === 'rain') {
    if (moveType === 'water') return 1.5;
    if (moveType === 'fire') return 0.5;
  }
  return 1;
}

function getWeatherDefMult(weather: string, defTypes: string[], defStatKey: StatKey): number {
  // Sand: Rock types get 1.5x SpD
  if (weather === 'sand' && defStatKey === 'special-defense' && defTypes.includes('rock')) return 1.5;
  // Snow: Ice types get 1.5x Def (gen 9+)
  if (weather === 'snow' && defStatKey === 'defense' && defTypes.includes('ice')) return 1.5;
  return 1;
}

function getTerrainMult(terrain: string, moveType: string, atkTypes: string[]): number {
  const grounded = true; // simplified - assume grounded
  if (!grounded) return 1;
  if (terrain === 'electric' && moveType === 'electric') return 1.3;
  if (terrain === 'grassy' && moveType === 'grass') return 1.3;
  if (terrain === 'psychic' && moveType === 'psychic') return 1.3;
  if (terrain === 'misty' && moveType === 'dragon') return 0.5;
  return 1;
}

function computeDamageRolls(
  level: number,
  power: number,
  rawAtk: number,
  rawDef: number,
  atkBoost: number,
  defBoost: number,
  stab: boolean,
  adaptability: boolean,
  typeEff: number,
  weatherMult: number,
  terrainMult: number,
  burnHalve: boolean,
  screenMult: number,
  atkItemMult: number,
  defItemMult: number,
  formatMult: number,
  abilityMult: number,
  criticalHit: boolean = false,
  weatherDefMult: number = 1,
): number[] {
  // Critical hit: use positive atk boosts only, ignore negative def boosts
  const atkBoostEff = criticalHit ? Math.max(0, atkBoost) : atkBoost;
  const defBoostEff = criticalHit ? Math.min(0, defBoost) : defBoost;
  const atkFinal = Math.floor(rawAtk * applyBoostMult(atkBoostEff));
  const defFinal = Math.floor(rawDef * applyBoostMult(defBoostEff) * weatherDefMult);

  const atkUsed = Math.floor(atkFinal * atkItemMult);
  const defUsed = Math.floor(defFinal * defItemMult);

  const baseDmg = Math.floor(
    Math.floor(Math.floor(2 * level / 5 + 2) * power * atkUsed / defUsed / 50) + 2
  );

  const stabMult = stab ? (adaptability ? 2.0 : 1.5) : 1.0;
  const burnMult = burnHalve ? 0.5 : 1.0;
  const critMult = criticalHit ? 1.5 : 1.0;
  // Critical hit ignores screens
  const screenEffMult = criticalHit ? 1.0 : screenMult;

  const rolls: number[] = [];
  for (let i = 0; i < 16; i++) {
    const rand = (85 + i) / 100;
    let dmg = Math.floor(baseDmg * rand);
    dmg = Math.floor(dmg * stabMult);
    dmg = Math.floor(dmg * typeEff);
    dmg = Math.floor(dmg * weatherMult);
    dmg = Math.floor(dmg * terrainMult);
    dmg = Math.floor(dmg * burnMult);
    dmg = Math.floor(dmg * screenEffMult);
    dmg = Math.floor(dmg * abilityMult);
    dmg = Math.floor(dmg * formatMult);
    dmg = Math.floor(dmg * critMult);
    rolls.push(Math.max(1, dmg));
  }
  return rolls;
}

function hkoDescription(rolls: number[], defHP: number): string {
  if (defHP <= 0) return '—';
  const min = rolls[0];
  const max = rolls[15];
  if (min >= defHP) return 'Guaranteed OHKO';
  if (max >= defHP) {
    const ohkoCount = rolls.filter(r => r >= defHP).length;
    return `Possible OHKO (${ohkoCount}/16 rolls)`;
  }
  // Check 2HKO
  if (min * 2 >= defHP) return 'Guaranteed 2HKO';
  if (max * 2 >= defHP) return 'Possible 2HKO';
  if (min * 3 >= defHP) return 'Guaranteed 3HKO';
  if (max * 3 >= defHP) return 'Possible 3HKO';
  const n = Math.ceil(defHP / max);
  return `${n}HKO (best case)`;
}

function getSessionCache<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function setSessionCache(key: string, value: unknown) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ─── AUTOCOMPLETE DROPDOWN ──────────────────────────────────────────────────

interface AutocompleteProps {
  placeholder: string;
  allPokemon: PokemonListEntry[];
  onSelect: (entry: PokemonListEntry) => void;
  disabled?: boolean;
}

function PokemonAutocomplete({ placeholder, allPokemon, onSelect, disabled }: AutocompleteProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return allPokemon.filter(p => p.name.includes(q) || String(p.id).includes(q)).slice(0, 20);
  }, [query, allPokemon]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className={styles.autocomplete} ref={ref}>
      <input
        className={styles.input}
        placeholder={placeholder}
        value={query}
        disabled={disabled}
        onChange={e => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => query && setOpen(true)}
      />
      {open && filtered.length > 0 && (
        <div className={styles.dropdown}>
          {filtered.map(p => (
            <button
              key={p.id}
              className={styles.dropdownItem}
              onMouseDown={() => {
                onSelect(p);
                setQuery(p.name.replace(/-/g, ' '));
                setOpen(false);
              }}
            >
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
                alt={p.name}
                width={40} height={40}
                className={styles.dropdownSprite}
              />
              <span className={styles.dropdownName}>{p.name.replace(/-/g, ' ')}</span>
              <span className={styles.dropdownNum}>#{String(p.id).padStart(4, '0')}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── POKEMON PANEL ──────────────────────────────────────────────────────────

interface PanelProps {
  role: 'attacker' | 'defender';
  panel: PanelState;
  onChange: (update: Partial<PanelState>) => void;
  allPokemon: PokemonListEntry[];
  selectedMove: MoveData | null;
}

function PokemonPanel({ role, panel, onChange, allPokemon, selectedMove }: PanelProps) {
  const isAttacker = role === 'attacker';
  const [loading, setLoading] = useState(false);
  const [moveQuery, setMoveQuery] = useState('');
  const [moveDropdownOpen, setMoveDropdownOpen] = useState(false);
  const [moveList, setMoveList] = useState<string[]>([]);
  const [moveCache, setMoveCacheState] = useState<Record<string, MoveData>>({});
  const moveRef = useRef<HTMLDivElement>(null);

  const totalEVs = Object.values(panel.evs).reduce((a, b) => a + b, 0);

  async function loadPokemon(entry: PokemonListEntry) {
    const cacheKey = `pkmn-${entry.id}`;
    const cached = getSessionCache<PokemonData>(cacheKey);
    if (cached) {
      onChange({
        pokemon: cached,
        currentHP: calcStat(cached.stats.hp, 'hp', 31, 0, panel.level, 1),
      });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${entry.id}`);
      const d = await res.json();
      const stats: Record<StatKey, number> = {} as Record<StatKey, number>;
      for (const s of d.stats) {
        stats[s.stat.name as StatKey] = s.base_stat;
      }
      const pokemon: PokemonData = {
        id: d.id,
        name: d.name,
        types: d.types.map((t: { type: { name: string } }) => t.type.name),
        stats,
        abilities: d.abilities.map((a: { ability: { name: string }; is_hidden: boolean }) => ({
          name: a.ability.name,
          isHidden: a.is_hidden,
        })),
        moves: d.moves.map((m: { move: { name: string } }) => m.move.name),
      };
      setSessionCache(cacheKey, pokemon);
      setMoveList(pokemon.moves);
      onChange({
        pokemon,
        ability: pokemon.abilities[0]?.name ?? '',
        currentHP: calcStat(stats.hp, 'hp', 31, 0, panel.level, 1),
      });
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  useEffect(() => {
    if (panel.pokemon) setMoveList(panel.pokemon.moves);
  }, [panel.pokemon]);

  const filteredMoves = useMemo(() => {
    if (!moveQuery.trim()) return moveList.slice(0, 30);
    const q = moveQuery.toLowerCase().replace(/\s+/g, '-');
    return moveList.filter(m => m.includes(q)).slice(0, 30);
  }, [moveQuery, moveList]);

  async function selectMove(moveName: string) {
    setMoveDropdownOpen(false);
    setMoveQuery(moveName.replace(/-/g, ' '));
    if (moveCache[moveName]) {
      onChange({ ability: panel.ability }); // trigger recalc
      return;
    }
    const cacheKey = `move-${moveName}`;
    const cached = getSessionCache<MoveData>(cacheKey);
    if (cached) {
      setMoveCacheState(prev => ({ ...prev, [moveName]: cached }));
      return;
    }
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/move/${moveName}`);
      const d = await res.json();
      const move: MoveData = {
        name: moveName,
        power: d.power,
        category: d.damage_class?.name ?? 'physical',
        type: d.type?.name ?? 'normal',
      };
      setSessionCache(cacheKey, move);
      setMoveCacheState(prev => ({ ...prev, [moveName]: move }));
    } catch {}
  }

  // Expose selected move to parent via onChange
  const [currentMoveName, setCurrentMoveName] = useState<string>('');
  const selectedMoveData = moveCache[currentMoveName] ?? null;

  function handleMoveSelect(name: string) {
    setCurrentMoveName(name);
    selectMove(name);
  }

  useEffect(() => {
    if (selectedMoveData && isAttacker) {
      // We'll handle this differently — pass up through a different mechanism
    }
  }, [selectedMoveData, isAttacker]);

  // Compute displayed stats
  const statsDisplay = STAT_KEYS.map(key => {
    const base = panel.pokemon?.stats[key] ?? 0;
    const iv = panel.ivs[key];
    const ev = panel.evs[key];
    const nat = getNatureMod(panel.nature, key);
    const final = panel.pokemon ? calcStat(base, key, iv, ev, panel.level, nat) : 0;
    const natMod = nat > 1 ? '+' : nat < 1 ? '-' : '';
    return { key, base, iv, ev, final, natMod };
  });

  const artworkUrl = panel.pokemon
    ? panel.isShiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${panel.pokemon.id}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${panel.pokemon.id}.png`
    : null;

  const primaryType = panel.pokemon?.types[0] ?? 'normal';
  const glowColor = TYPE_COLORS[primaryType] ?? '#4fc3f7';

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.panelHeader}>
        <span className={styles.panelRole}>{isAttacker ? '⚔️ Attacker' : '🛡️ Defender'}</span>
      </div>

      {/* Pokémon Search */}
      <div className={styles.section}>
        <label className={styles.label}>Pokémon</label>
        <PokemonAutocomplete
          placeholder={`Search Pokémon...`}
          allPokemon={allPokemon}
          onSelect={loadPokemon}
          disabled={loading}
        />
        {loading && <div className={styles.loadingText}>Loading...</div>}
      </div>

      {/* Artwork + Info */}
      {panel.pokemon && (
        <div className={styles.artworkSection}>
          <div className={styles.artworkGlow} style={{ '--glow-color': glowColor } as React.CSSProperties}>
            {artworkUrl && (
              <img
                key={artworkUrl}
                src={artworkUrl}
                alt={panel.pokemon.name}
                width={160} height={160}
                className={styles.artwork}
              />
            )}
          </div>
          <div className={styles.pokemonMeta}>
            <div className={styles.pokemonName}>
              {panel.pokemon.name.replace(/-/g, ' ')}
              <span className={styles.dexNum}>#{String(panel.pokemon.id).padStart(4, '0')}</span>
            </div>
            <div className={styles.typeBadges}>
              {panel.pokemon.types.map(t => (
                <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? '#888' }}>{t}</span>
              ))}
              <button
                className={`${styles.shinyBtn} ${panel.isShiny ? styles.shinyActive : ''}`}
                onClick={() => onChange({ isShiny: !panel.isShiny })}
                title="Toggle shiny"
              >
                ✦
              </button>
            </div>
          </div>
        </div>
      )}

      {panel.pokemon && (
        <>
          {/* Level & Nature */}
          <div className={styles.row2}>
            <div className={styles.fieldGroup}>
              <label className={styles.label}>Level</label>
              <input
                type="number" min="1" max="100"
                className={styles.inputSmall}
                value={panel.level}
                onChange={e => onChange({ level: Math.max(1, Math.min(100, parseInt(e.target.value) || 50)) })}
              />
            </div>
            <div className={styles.fieldGroup} style={{ flex: 2 }}>
              <label className={styles.label}>Nature</label>
              <select
                className={styles.select}
                value={panel.nature}
                onChange={e => onChange({ nature: e.target.value })}
              >
                {ALL_25_NATURES.map(n => {
                  const tag = n.plus ? ` (+${STAT_SHORT[n.plus as StatKey]}/-${STAT_SHORT[n.minus as StatKey]})` : '';
                  return <option key={n.name} value={n.name}>{n.name}{tag}</option>;
                })}
              </select>
            </div>
          </div>

          {/* Stats */}
          <div className={styles.section}>
            <div className={styles.statsHeader}>
              <span className={styles.label} style={{ margin: 0 }}>Stats</span>
              <span className={styles.evTotal}>EVs: {totalEVs}/508</span>
            </div>
            <div className={styles.statsGrid}>
              {statsDisplay.map(({ key, base, iv, ev, final, natMod }) => (
                <div key={key} className={styles.statRow}>
                  <span className={`${styles.statName} ${natMod === '+' ? styles.statPlus : natMod === '-' ? styles.statMinus : ''}`}>
                    {STAT_SHORT[key]}
                  </span>
                  <span className={styles.statBase}>{base}</span>
                  <input
                    type="number"
                    className={styles.statFinal}
                    value={final}
                    readOnly
                    title={`Final ${STAT_SHORT[key]}`}
                  />
                  {key !== 'hp' && (
                    <div className={styles.statSliders}>
                      <div className={styles.sliderRow}>
                        <span className={styles.sliderLabel}>IV</span>
                        <input
                          type="range" min="0" max="31"
                          value={iv}
                          onChange={e => onChange({ ivs: { ...panel.ivs, [key]: parseInt(e.target.value) } })}
                          className={styles.slider}
                          aria-label={`${key} IV`}
                        />
                        <span className={styles.sliderVal}>{iv}</span>
                      </div>
                      <div className={styles.sliderRow}>
                        <span className={styles.sliderLabel}>EV</span>
                        <input
                          type="range" min="0" max="252" step="4"
                          value={ev}
                          onChange={e => {
                            const newEv = parseInt(e.target.value);
                            const otherEvs = totalEVs - panel.evs[key];
                            const capped = Math.min(newEv, 508 - otherEvs);
                            onChange({ evs: { ...panel.evs, [key]: capped } });
                          }}
                          className={styles.slider}
                          aria-label={`${key} EV`}
                        />
                        <span className={styles.sliderVal}>{ev}</span>
                      </div>
                    </div>
                  )}
                  {key === 'hp' && (
                    <div className={styles.statSliders}>
                      <div className={styles.sliderRow}>
                        <span className={styles.sliderLabel}>EV</span>
                        <input
                          type="range" min="0" max="252" step="4"
                          value={ev}
                          onChange={e => onChange({ evs: { ...panel.evs, [key]: parseInt(e.target.value) } })}
                          className={styles.slider}
                          aria-label="HP EV"
                        />
                        <span className={styles.sliderVal}>{ev}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stat Boosts */}
          <div className={styles.section}>
            <label className={styles.label}>Stat Boosts</label>
            <div className={styles.boostsGrid}>
              {(['attack','defense','special-attack','special-defense','speed'] as StatKey[]).map(k => (
                <div key={k} className={styles.boostItem}>
                  <span className={styles.boostLabel}>{STAT_SHORT[k]}</span>
                  <div className={styles.boostControls}>
                    <button className={styles.boostBtn} onClick={() => onChange({ boosts: { ...panel.boosts, [k]: Math.max(-6, panel.boosts[k] - 1) } })}>−</button>
                    <span className={`${styles.boostVal} ${panel.boosts[k] > 0 ? styles.boostPos : panel.boosts[k] < 0 ? styles.boostNeg : ''}`}>
                      {panel.boosts[k] > 0 ? `+${panel.boosts[k]}` : panel.boosts[k]}
                    </span>
                    <button className={styles.boostBtn} onClick={() => onChange({ boosts: { ...panel.boosts, [k]: Math.min(6, panel.boosts[k] + 1) } })}>+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ability */}
          <div className={styles.section}>
            <label className={styles.label}>Ability</label>
            <select
              className={styles.select}
              value={panel.ability}
              onChange={e => onChange({ ability: e.target.value })}
            >
              {panel.pokemon.abilities.map(a => (
                <option key={a.name} value={a.name}>
                  {a.name.replace(/-/g, ' ')}{a.isHidden ? ' (Hidden)' : ''}
                  {ABILITY_EFFECTS[a.name] ? ` — ${ABILITY_EFFECTS[a.name].note}` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Item */}
          <div className={styles.section}>
            <label className={styles.label}>Held Item</label>
            <select
              className={styles.select}
              value={panel.item}
              onChange={e => onChange({ item: e.target.value })}
            >
              {DAMAGE_ITEMS.map(item => (
                <option key={item.name} value={item.name}>
                  {item.label} — {item.note}
                </option>
              ))}
            </select>
          </div>

          {/* Move Selection — only on attacker */}
          {isAttacker && (
            <div className={styles.section} ref={moveRef}>
              <label className={styles.label}>Move</label>
              <div className={styles.autocomplete}>
                <input
                  className={styles.input}
                  placeholder="Search move..."
                  value={moveQuery}
                  onChange={e => { setMoveQuery(e.target.value); setMoveDropdownOpen(true); }}
                  onFocus={() => setMoveDropdownOpen(true)}
                />
                {moveDropdownOpen && filteredMoves.length > 0 && (
                  <div className={styles.dropdown}>
                    {filteredMoves.map(m => (
                      <button
                        key={m}
                        className={styles.dropdownItem}
                        onMouseDown={() => { handleMoveSelect(m); }}
                      >
                        <span className={styles.dropdownName}>{m.replace(/-/g, ' ')}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {selectedMoveData && (
                <div className={styles.moveCard}>
                  <span className={styles.moveName}>{selectedMoveData.name.replace(/-/g, ' ')}</span>
                  <span className={styles.typeBadge} style={{ background: TYPE_COLORS[selectedMoveData.type] ?? '#888' }}>
                    {selectedMoveData.type}
                  </span>
                  <span className={`${styles.moveCat} ${styles[`cat_${selectedMoveData.category}`]}`}>
                    {selectedMoveData.category}
                  </span>
                  <span className={styles.movePower}>PWR {selectedMoveData.power ?? '—'}</span>
                </div>
              )}
            </div>
          )}

          {/* Status */}
          <div className={styles.section}>
            <label className={styles.label}>Status</label>
            <div className={styles.toggleRow}>
              <button
                className={`${styles.toggleBtn} ${panel.isBurned ? styles.toggleActive : ''}`}
                onClick={() => onChange({ isBurned: !panel.isBurned })}
              >🔥 Burn {isAttacker ? '(½ Atk)' : ''}</button>
              {!isAttacker && (
                <>
                  <button
                    className={`${styles.toggleBtn} ${panel.hasSubstitute ? styles.toggleActive : ''}`}
                    onClick={() => onChange({ hasSubstitute: !panel.hasSubstitute })}
                  >🫧 Substitute</button>
                  <button
                    className={`${styles.toggleBtn} ${panel.lightScreen ? styles.toggleActive : ''}`}
                    onClick={() => onChange({ lightScreen: !panel.lightScreen })}
                  >🌟 Light Screen</button>
                  <button
                    className={`${styles.toggleBtn} ${panel.reflect ? styles.toggleActive : ''}`}
                    onClick={() => onChange({ reflect: !panel.reflect })}
                  >🪞 Reflect</button>
                </>
              )}
            </div>
          </div>

          {/* HP Bar for defender */}
          {!isAttacker && (
            <div className={styles.section}>
              <label className={styles.label}>
                Current HP: {panel.currentHP} / {calcStat(panel.pokemon.stats.hp, 'hp', panel.ivs.hp, panel.evs.hp, panel.level, 1)}
              </label>
              <input
                type="range"
                min="0"
                max={calcStat(panel.pokemon.stats.hp, 'hp', panel.ivs.hp, panel.evs.hp, panel.level, 1)}
                value={panel.currentHP}
                onChange={e => onChange({ currentHP: parseInt(e.target.value) })}
                className={styles.slider}
                style={{ width: '100%' }}
                aria-label="Current HP"
              />
              <div className={styles.hpBar}>
                <div
                  className={styles.hpFill}
                  style={{
                    width: `${Math.round(panel.currentHP / calcStat(panel.pokemon.stats.hp, 'hp', panel.ivs.hp, panel.evs.hp, panel.level, 1) * 100)}%`,
                    background: panel.currentHP / calcStat(panel.pokemon.stats.hp, 'hp', panel.ivs.hp, panel.evs.hp, panel.level, 1) > 0.5 ? '#4ade80' : panel.currentHP / calcStat(panel.pokemon.stats.hp, 'hp', panel.ivs.hp, panel.evs.hp, panel.level, 1) > 0.2 ? '#facc15' : '#f87171',
                  }}
                />
              </div>
            </div>
          )}
        </>
      )}

      {/* Expose selected move to parent — hack via hidden state */}
      {isAttacker && selectedMoveData && (
        <MoveExposer move={selectedMoveData} />
      )}
    </div>
  );
}

// Hack component to bubble move selection up — we'll refactor to pass setter
function MoveExposer({ move }: { move: MoveData }) {
  return null;
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

function defaultPanel(level = 50): PanelState {
  return {
    pokemon: null,
    level,
    nature: 'Hardy',
    ivs: defaultIVs(),
    evs: defaultEVs(),
    boosts: defaultBoosts(),
    ability: '',
    item: 'none',
    isBurned: false,
    isShiny: false,
    hasSubstitute: false,
    lightScreen: false,
    reflect: false,
    currentHP: 0,
  };
}

export default function DamageClient() {
  const [allPokemon, setAllPokemon] = useState<PokemonListEntry[]>([]);
  const [attacker, setAttacker] = useState<PanelState>(defaultPanel());
  const [defender, setDefender] = useState<PanelState>(defaultPanel());
  const [selectedMove, setSelectedMove] = useState<MoveData | null>(null);
  const [moveQuery, setMoveQuery] = useState('');
  const [moveDropdownOpen, setMoveDropdownOpen] = useState(false);
  const [moveList, setMoveList] = useState<string[]>([]);
  const [moveLoading, setMoveLoading] = useState(false);
  const [field, setField] = useState<FieldState>({
    weather: 'none', terrain: 'none', trickRoom: false, gen: 9, format: 'singles', criticalHit: false, flashFireActive: false,
  });

  const [atkLoading, setAtkLoading] = useState(false);
  const [defLoading, setDefLoading] = useState(false);

  // Load Pokémon list
  useEffect(() => {
    const cached = getSessionCache<PokemonListEntry[]>('pokemon-list-all');
    if (cached) { setAllPokemon(cached); return; }
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1025')
      .then(r => r.json())
      .then(d => {
        const list: PokemonListEntry[] = d.results.map((p: { name: string; url: string }, i: number) => ({
          id: i + 1,
          name: p.name,
        }));
        setSessionCache('pokemon-list-all', list);
        setAllPokemon(list);
      })
      .catch(console.error);
  }, []);

  async function loadPokemon(entry: PokemonListEntry, role: 'attacker' | 'defender') {
    const setLoading = role === 'attacker' ? setAtkLoading : setDefLoading;
    const setPanel = role === 'attacker'
      ? (u: Partial<PanelState>) => setAttacker(p => ({ ...p, ...u }))
      : (u: Partial<PanelState>) => setDefender(p => ({ ...p, ...u }));

    const cacheKey = `pkmn-${entry.id}`;
    const cached = getSessionCache<PokemonData>(cacheKey);
    if (cached) {
      const level = role === 'attacker' ? attacker.level : defender.level;
      setPanel({
        pokemon: cached,
        ability: cached.abilities[0]?.name ?? '',
        currentHP: calcStat(cached.stats.hp, 'hp', 31, 0, level, 1),
      });
      if (role === 'attacker') setMoveList(cached.moves);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${entry.id}`);
      const d = await res.json();
      const stats: Record<StatKey, number> = {} as Record<StatKey, number>;
      for (const s of d.stats) stats[s.stat.name as StatKey] = s.base_stat;
      const pokemon: PokemonData = {
        id: d.id,
        name: d.name,
        types: d.types.map((t: { type: { name: string } }) => t.type.name),
        stats,
        abilities: d.abilities.map((a: { ability: { name: string }; is_hidden: boolean }) => ({
          name: a.ability.name,
          isHidden: a.is_hidden,
        })),
        moves: d.moves.map((m: { move: { name: string } }) => m.move.name),
      };
      setSessionCache(cacheKey, pokemon);
      const level = role === 'attacker' ? attacker.level : defender.level;
      setPanel({
        pokemon,
        ability: pokemon.abilities[0]?.name ?? '',
        currentHP: calcStat(stats.hp, 'hp', 31, 0, level, 1),
      });
      if (role === 'attacker') setMoveList(pokemon.moves);
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  async function loadMove(moveName: string) {
    const cacheKey = `move-${moveName}`;
    const cached = getSessionCache<MoveData>(cacheKey);
    if (cached) { setSelectedMove(cached); return; }
    setMoveLoading(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/move/${moveName}`);
      const d = await res.json();
      const move: MoveData = {
        name: moveName,
        power: d.power,
        category: d.damage_class?.name ?? 'physical',
        type: d.type?.name ?? 'normal',
      };
      setSessionCache(cacheKey, move);
      setSelectedMove(move);
    } catch {}
    setMoveLoading(false);
  }

  const filteredMoves = useMemo(() => {
    if (!moveQuery.trim()) return moveList.slice(0, 30);
    const q = moveQuery.toLowerCase().replace(/\s+/g, '-');
    return moveList.filter(m => m.includes(q)).slice(0, 30);
  }, [moveQuery, moveList]);

  // Compute stats
  function getPanelStats(panel: PanelState) {
    if (!panel.pokemon) return null;
    const result: Record<StatKey, number> = {} as Record<StatKey, number>;
    for (const key of STAT_KEYS) {
      const nat = getNatureMod(panel.nature, key);
      result[key] = calcStat(panel.pokemon.stats[key], key, panel.ivs[key], panel.evs[key], panel.level, nat);
    }
    return result;
  }

  const atkStats = getPanelStats(attacker);
  const defStats = getPanelStats(defender);

  // Compute damage
  const dmgResult = useMemo(() => {
    if (!attacker.pokemon || !defender.pokemon || !selectedMove || !atkStats || !defStats) return null;

    const isSpecial = selectedMove.category === 'special';
    const atkStatKey: StatKey = isSpecial ? 'special-attack' : 'attack';
    const defStatKey: StatKey = isSpecial ? 'special-defense' : 'defense';

    // Variable power moves
    let movePower = selectedMove.power;
    if (selectedMove.name === 'gyro-ball' && atkStats && defStats) {
      const atkSpe = Math.floor(atkStats.speed * applyBoostMult(attacker.boosts.speed));
      const defSpe = Math.floor(defStats.speed * applyBoostMult(defender.boosts.speed));
      if (atkSpe > 0) movePower = Math.min(150, Math.floor(25 * defSpe / atkSpe) + 1);
    }
    if (selectedMove.name === 'facade' && (attacker.isBurned)) {
      movePower = (movePower ?? 70) * 2;
    }
    if (!movePower) return null;

    // Flash Fire: if attacker has flash fire triggered and move is fire, 1.5x; if defender has levitate, immune to ground
    if (defender.ability === 'levitate' && selectedMove.type === 'ground') {
      return { rolls: [0], minDmg: 0, maxDmg: 0, defHP: defStats.hp, minPct: '0.0', maxPct: '0.0', hko: 'No Effect (Levitate)', typeEff: 0, stab: false, speedNote: '', atkName: attacker.pokemon.name.replace(/-/g, ' '), defName: defender.pokemon.name.replace(/-/g, ' '), immune: true, immuneReason: 'Levitate (immune to Ground)' };
    }
    if (attacker.ability === 'flash-fire' && field.flashFireActive && selectedMove.type === 'fire') {
      // Flash fire attacker boosts fire moves 1.5x — handled in abilityMult
    }

    const rawAtk = atkStats[atkStatKey];
    const rawDef = defStats[defStatKey];

    // Intimidate: -1 Atk on defender when attacker has it (show in boosts, already applied if user set it)
    // We auto-show a note but don't auto-apply (user should set boost)

    const stab = attacker.pokemon.types.includes(selectedMove.type);
    const adaptability = attacker.ability === 'adaptability';
    let typeEff = getTypeEffMult(selectedMove.type, defender.pokemon.types);

    // Thick Fat: defender halves fire/ice damage
    if (defender.ability === 'thick-fat' && (selectedMove.type === 'fire' || selectedMove.type === 'ice')) {
      typeEff *= 0.5;
    }
    // Wonder Guard: only super effective moves hit
    if (defender.ability === 'wonder-guard' && typeEff <= 1) {
      return { rolls: [0], minDmg: 0, maxDmg: 0, defHP: defStats.hp, minPct: '0.0', maxPct: '0.0', hko: 'No Effect (Wonder Guard)', typeEff: 0, stab: false, speedNote: '', atkName: attacker.pokemon.name.replace(/-/g, ' '), defName: defender.pokemon.name.replace(/-/g, ' '), immune: true, immuneReason: 'Wonder Guard (not super effective)' };
    }

    const weatherMult = getWeatherMult(field.weather, selectedMove.type, field.gen);
    const terrainMult = getTerrainMult(field.terrain, selectedMove.type, attacker.pokemon.types);
    const burnHalve = attacker.isBurned && !isSpecial;

    const screenMult = isSpecial
      ? (defender.lightScreen ? (field.format === 'doubles' ? 2/3 : 0.5) : 1)
      : (defender.reflect ? (field.format === 'doubles' ? 2/3 : 0.5) : 1);

    const weatherDefMult = getWeatherDefMult(field.weather, defender.pokemon.types, defStatKey);

    // Item multipliers
    const atkItem = DAMAGE_ITEMS.find(i => i.name === attacker.item);
    let atkItemMult = 1;
    if (atkItem) {
      if (atkItem.atkMult) {
        if (attacker.item === 'choice-band' && !isSpecial) atkItemMult = atkItem.atkMult;
        else if (attacker.item === 'choice-specs' && isSpecial) atkItemMult = atkItem.atkMult;
        else if (attacker.item === 'life-orb') atkItemMult = atkItem.atkMult;
        else if (attacker.item === 'expert-belt' && typeEff > 1) atkItemMult = atkItem.atkMult;
        else if (attacker.item === 'muscle-band' && !isSpecial) atkItemMult = atkItem.atkMult;
        else if (attacker.item === 'wise-glasses' && isSpecial) atkItemMult = atkItem.atkMult;
        else if (atkItem.type && atkItem.type === selectedMove.type) atkItemMult = atkItem.atkMult;
      }
    }

    const defItem = DAMAGE_ITEMS.find(i => i.name === defender.item);
    let defItemMult = 1;
    if (defItem?.defMult) defItemMult = defItem.defMult;

    // Ability mult
    let abilityMult = 1;
    const atkAbilityEffect = ABILITY_EFFECTS[attacker.ability];
    if (atkAbilityEffect?.mult) {
      if (attacker.ability === 'huge-power' || attacker.ability === 'pure-power') {
        if (!isSpecial) abilityMult *= atkAbilityEffect.mult;
      } else if (attacker.ability === 'technician') {
        if ((movePower ?? 0) <= 60) abilityMult *= atkAbilityEffect.mult;
      } else if (attacker.ability === 'flash-fire' && field.flashFireActive && selectedMove.type === 'fire') {
        abilityMult *= 1.5;
      } else {
        abilityMult *= atkAbilityEffect.mult;
      }
    }

    const formatMult = field.format === 'doubles' ? 0.75 : 1;

    const rolls = computeDamageRolls(
      attacker.level,
      movePower,
      rawAtk, rawDef,
      attacker.boosts[atkStatKey], defender.boosts[defStatKey],
      stab, adaptability, typeEff,
      weatherMult, terrainMult, burnHalve, screenMult,
      atkItemMult, defItemMult, formatMult, abilityMult,
      field.criticalHit, weatherDefMult,
    );

    const defHP = defStats.hp;
    const minPct = (rolls[0] / defHP * 100).toFixed(1);
    const maxPct = (rolls[15] / defHP * 100).toFixed(1);
    const hko = hkoDescription(rolls, defHP);

    // Speed comparison
    const atkSpd = Math.floor(atkStats.speed * applyBoostMult(attacker.boosts.speed));
    const defSpd = Math.floor(defStats.speed * applyBoostMult(defender.boosts.speed));
    const atkName = attacker.pokemon.name.replace(/-/g, ' ');
    const defName = defender.pokemon.name.replace(/-/g, ' ');
    let speedNote = '';
    if (atkSpd > defSpd) speedNote = `${atkName} (${atkSpd}) outspeeds ${defName} (${defSpd})`;
    else if (defSpd > atkSpd) speedNote = `${defName} (${defSpd}) outspeeds ${atkName} (${atkSpd})`;
    else speedNote = `Speed tie (both ${atkSpd})`;

    if (field.trickRoom) {
      if (defSpd > atkSpd) speedNote = `Trick Room: ${atkName} (${atkSpd}) moves first`;
      else if (atkSpd > defSpd) speedNote = `Trick Room: ${defName} (${defSpd}) moves first`;
      else speedNote = `Trick Room: Speed tie (both ${atkSpd})`;
    }

    // Intimidate note
    const intimidateNote = attacker.ability === 'intimidate' && !isSpecial
      ? 'Intimidate: set Defender Atk boost to -1 for accurate calc'
      : null;

    return {
      rolls,
      minDmg: rolls[0],
      maxDmg: rolls[15],
      defHP,
      minPct,
      maxPct,
      hko,
      typeEff,
      stab,
      speedNote,
      atkName,
      defName,
      immune: false,
      immuneReason: null as string | null,
      intimidateNote,
      movePower,
    };
  }, [attacker, defender, selectedMove, atkStats, defStats, field]);

  const totalAtkEVs = Object.values(attacker.evs).reduce((a, b) => a + b, 0);
  const totalDefEVs = Object.values(defender.evs).reduce((a, b) => a + b, 0);

  // Stat bars for display
  function StatRows({ panel, setPanel }: { panel: PanelState; setPanel: (u: Partial<PanelState>) => void }) {
    if (!panel.pokemon) return null;
    const totalEVs = Object.values(panel.evs).reduce((a, b) => a + b, 0);
    return (
      <div className={styles.statsSection}>
        <div className={styles.statsHeader2}>
          <span className={styles.label} style={{ margin: 0 }}>Stats</span>
          <span className={styles.evTotal}>EVs: {totalEVs}/508</span>
        </div>
        {STAT_KEYS.map(key => {
          const base = panel.pokemon!.stats[key];
          const iv = panel.ivs[key];
          const ev = panel.evs[key];
          const nat = getNatureMod(panel.nature, key);
          const final = calcStat(base, key, iv, ev, panel.level, nat);
          const natMod = nat > 1 ? 1 : nat < 1 ? -1 : 0;
          return (
            <div key={key} className={styles.statRow2}>
              <span className={`${styles.statName2} ${natMod > 0 ? styles.statPlus : natMod < 0 ? styles.statMinus : ''}`}>
                {STAT_SHORT[key]}
              </span>
              <span className={styles.baseVal}>{base}</span>
              <div className={styles.statBar}>
                <div className={styles.statBarFill} style={{ width: `${Math.min(100, base / 255 * 100)}%`, background: base >= 100 ? '#4ade80' : base >= 60 ? '#facc15' : '#f87171' }} />
              </div>
              <span className={styles.finalVal}>{final}</span>
              {key !== 'hp' && (
                <div className={styles.ivevCol}>
                  <div className={styles.microSlider}>
                    <span>IV</span>
                    <input type="range" min="0" max="31" value={iv}
                      onChange={e => setPanel({ ivs: { ...panel.ivs, [key]: parseInt(e.target.value) } })}
                      className={styles.sliderMicro} aria-label={`${key} IV`} />
                    <span>{iv}</span>
                  </div>
                  <div className={styles.microSlider}>
                    <span>EV</span>
                    <input type="range" min="0" max="252" step="4" value={ev}
                      onChange={e => {
                        const newEv = parseInt(e.target.value);
                        const other = totalEVs - panel.evs[key];
                        setPanel({ evs: { ...panel.evs, [key]: Math.min(newEv, 508 - other) } });
                      }}
                      className={styles.sliderMicro} aria-label={`${key} EV`} />
                    <span>{ev}</span>
                  </div>
                </div>
              )}
              {key === 'hp' && (
                <div className={styles.ivevCol}>
                  <div className={styles.microSlider}>
                    <span>EV</span>
                    <input type="range" min="0" max="252" step="4" value={ev}
                      onChange={e => setPanel({ evs: { ...panel.evs, [key]: parseInt(e.target.value) } })}
                      className={styles.sliderMicro} aria-label="HP EV" />
                    <span>{ev}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  function ArtworkCard({ panel, role }: { panel: PanelState; role: 'attacker' | 'defender' }) {
    if (!panel.pokemon) return null;
    const primaryType = panel.pokemon.types[0];
    const glowColor = TYPE_COLORS[primaryType] ?? '#4fc3f7';
    const artUrl = panel.isShiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${panel.pokemon.id}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${panel.pokemon.id}.png`;

    const setPanel = role === 'attacker'
      ? (u: Partial<PanelState>) => setAttacker(p => ({ ...p, ...u }))
      : (u: Partial<PanelState>) => setDefender(p => ({ ...p, ...u }));

    return (
      <div className={styles.artCard}>
        <div className={styles.artGlowWrap} style={{ '--glow': glowColor } as React.CSSProperties}>
          <img key={artUrl} src={artUrl} alt={panel.pokemon.name} width={160} height={160} className={styles.artImg} />
        </div>
        <div className={styles.artMeta}>
          <div className={styles.artName}>
            {panel.pokemon.name.replace(/-/g, ' ')}
            <span className={styles.artNum}>#{String(panel.pokemon.id).padStart(4, '0')}</span>
          </div>
          <div className={styles.artTypes}>
            {panel.pokemon.types.map(t => (
              <span key={t} className={styles.typeBadge} style={{ background: TYPE_COLORS[t] ?? '#888' }}>{t}</span>
            ))}
            <button
              className={`${styles.shinyBtn} ${panel.isShiny ? styles.shinyActive : ''}`}
              onClick={() => setPanel({ isShiny: !panel.isShiny })}
              title="Toggle shiny"
            >✦</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotR} /><div className={styles.dotY} /><div className={styles.dotG} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>⚔️ Damage Calculator</span>
        </div>
        <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Damage Calculator</h1>
          <p className={styles.subtitle}>Gen 1–9 • Full 16-roll damage formula • Type effectiveness • Weather & terrain</p>
        </div>

        {/* ─── MAIN CALC LAYOUT ─── */}
        <div className={styles.calcLayout}>

          {/* ATTACKER PANEL */}
          <div className={styles.calcPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelRole}>⚔️ Attacker</span>
            </div>

            <div className={styles.searchSection}>
              <label className={styles.label}>Pokémon</label>
              <PokemonAutocomplete
                placeholder="Search Pokémon..."
                allPokemon={allPokemon}
                onSelect={e => loadPokemon(e, 'attacker')}
                disabled={atkLoading}
              />
              {atkLoading && <div className={styles.loadingText}>Loading...</div>}
            </div>

            <ArtworkCard panel={attacker} role="attacker" />

            {attacker.pokemon && (
              <>
                {/* Level + Nature */}
                <div className={styles.row2col}>
                  <div>
                    <label className={styles.label}>Level</label>
                    <input type="number" min="1" max="100" className={styles.inputSmall}
                      value={attacker.level}
                      onChange={e => setAttacker(p => ({ ...p, level: Math.max(1, Math.min(100, parseInt(e.target.value)||50)) }))}
                    />
                  </div>
                  <div style={{ flex: 2 }}>
                    <label className={styles.label}>Nature</label>
                    <select className={styles.select} value={attacker.nature}
                      onChange={e => setAttacker(p => ({ ...p, nature: e.target.value }))}>
                      {ALL_25_NATURES.map(n => {
                        const tag = n.plus ? ` (+${STAT_SHORT[n.plus as StatKey]}/-${STAT_SHORT[n.minus as StatKey]})` : '';
                        return <option key={n.name} value={n.name}>{n.name}{tag}</option>;
                      })}
                    </select>
                  </div>
                </div>

                {/* Stats */}
                <StatRows panel={attacker} setPanel={u => setAttacker(p => ({ ...p, ...u }))} />

                {/* Stat Boosts */}
                <div className={styles.boostSection}>
                  <label className={styles.label}>Boosts</label>
                  <div className={styles.boostsRow}>
                    {(['attack','defense','special-attack','special-defense','speed'] as StatKey[]).map(k => (
                      <div key={k} className={styles.boostItem}>
                        <span className={styles.boostName}>{STAT_SHORT[k]}</span>
                        <div className={styles.boostCtrl}>
                          <button className={styles.boostBtn} onClick={() => setAttacker(p => ({ ...p, boosts: { ...p.boosts, [k]: Math.max(-6, p.boosts[k]-1) } }))}>−</button>
                          <span className={`${styles.boostNum} ${attacker.boosts[k] > 0 ? styles.bPos : attacker.boosts[k] < 0 ? styles.bNeg : ''}`}>
                            {attacker.boosts[k] > 0 ? `+${attacker.boosts[k]}` : attacker.boosts[k]}
                          </span>
                          <button className={styles.boostBtn} onClick={() => setAttacker(p => ({ ...p, boosts: { ...p.boosts, [k]: Math.min(6, p.boosts[k]+1) } }))}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Move */}
                <div className={styles.section2}>
                  <label className={styles.label}>Move</label>
                  <div className={styles.autocomplete}>
                    <input className={styles.input}
                      placeholder="Search move..."
                      value={moveQuery}
                      onChange={e => { setMoveQuery(e.target.value); setMoveDropdownOpen(true); }}
                      onFocus={() => setMoveDropdownOpen(true)}
                      onBlur={() => setTimeout(() => setMoveDropdownOpen(false), 150)}
                    />
                    {moveDropdownOpen && filteredMoves.length > 0 && (
                      <div className={styles.dropdown}>
                        {filteredMoves.map(m => (
                          <button key={m} className={styles.dropdownItem}
                            onMouseDown={() => { setMoveQuery(m.replace(/-/g, ' ')); loadMove(m); setMoveDropdownOpen(false); }}>
                            <span className={styles.dropdownName}>{m.replace(/-/g, ' ')}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {moveLoading && <div className={styles.loadingText}>Loading move...</div>}
                  {selectedMove && (
                    <div className={styles.moveCard}>
                      <span className={styles.moveName}>{selectedMove.name.replace(/-/g, ' ')}</span>
                      <span className={styles.typeBadge} style={{ background: TYPE_COLORS[selectedMove.type] ?? '#888' }}>{selectedMove.type}</span>
                      <span className={`${styles.moveCat} ${styles[selectedMove.category]}`}>{selectedMove.category}</span>
                      <span className={styles.movePow}>PWR {selectedMove.power ?? '—'}</span>
                    </div>
                  )}
                </div>

                {/* Ability */}
                <div className={styles.section2}>
                  <label className={styles.label}>Ability</label>
                  <select className={styles.select} value={attacker.ability}
                    onChange={e => setAttacker(p => ({ ...p, ability: e.target.value }))}>
                    {attacker.pokemon.abilities.map(a => (
                      <option key={a.name} value={a.name}>
                        {a.name.replace(/-/g, ' ')}{a.isHidden ? ' ★' : ''}
                        {ABILITY_EFFECTS[a.name] ? ` — ${ABILITY_EFFECTS[a.name].note}` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Item */}
                <div className={styles.section2}>
                  <label className={styles.label}>Held Item</label>
                  <select className={styles.select} value={attacker.item}
                    onChange={e => setAttacker(p => ({ ...p, item: e.target.value }))}>
                    {DAMAGE_ITEMS.map(item => (
                      <option key={item.name} value={item.name}>{item.label}{item.type ? ` (${item.type})` : ''} — {item.note}</option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div className={styles.section2}>
                  <label className={styles.label}>Status</label>
                  <div className={styles.togglesRow}>
                    <button className={`${styles.toggleBtn} ${attacker.isBurned ? styles.toggleOn : ''}`}
                      onClick={() => setAttacker(p => ({ ...p, isBurned: !p.isBurned }))}>
                      🔥 Burned (½ Atk)
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* FIELD STRIP */}
          <div className={styles.fieldStrip}>
            <div className={styles.fieldTitle}>Field</div>

            <div className={styles.fieldGroup2}>
              <span className={styles.fieldLabel}>Weather</span>
              <div className={styles.fieldButtons}>
                {WEATHER_OPTIONS.map(w => (
                  <button key={w.id}
                    className={`${styles.fieldBtn} ${field.weather === w.id ? styles.fieldBtnActive : ''}`}
                    onClick={() => setField(f => ({ ...f, weather: w.id }))}
                    title={w.label}>
                    {w.icon}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup2}>
              <span className={styles.fieldLabel}>Terrain</span>
              <div className={styles.fieldButtons}>
                {TERRAIN_OPTIONS.map(t => (
                  <button key={t.id}
                    className={`${styles.fieldBtn} ${field.terrain === t.id ? styles.fieldBtnActive : ''}`}
                    onClick={() => setField(f => ({ ...f, terrain: t.id }))}
                    title={t.label}>
                    {t.icon}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup2}>
              <span className={styles.fieldLabel}>Gen</span>
              <div className={styles.fieldButtons} style={{ flexWrap: 'wrap' }}>
                {[1,2,3,4,5,6,7,8,9].map(g => (
                  <button key={g}
                    className={`${styles.fieldBtn} ${field.gen === g ? styles.fieldBtnActive : ''}`}
                    onClick={() => setField(f => ({ ...f, gen: g }))}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup2}>
              <span className={styles.fieldLabel}>Format</span>
              <div className={styles.fieldButtons}>
                {(['singles','doubles'] as const).map(fmt => (
                  <button key={fmt}
                    className={`${styles.fieldBtn} ${field.format === fmt ? styles.fieldBtnActive : ''}`}
                    onClick={() => setField(f => ({ ...f, format: fmt }))}>
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup2}>
              <button
                className={`${styles.fieldBtn} ${styles.fieldBtnWide} ${field.trickRoom ? styles.fieldBtnActive : ''}`}
                onClick={() => setField(f => ({ ...f, trickRoom: !f.trickRoom }))}>
                🔄 Trick Room
              </button>
            </div>

            <div className={styles.fieldGroup2}>
              <button
                className={`${styles.fieldBtn} ${styles.fieldBtnWide} ${field.criticalHit ? styles.fieldBtnActive : ''}`}
                onClick={() => setField(f => ({ ...f, criticalHit: !f.criticalHit }))}
                title="Critical Hit: ×1.5 damage, ignores negative Atk/positive Def boosts, ignores screens">
                🎯 Critical Hit
              </button>
            </div>

            <div className={styles.fieldGroup2}>
              <button
                className={`${styles.fieldBtn} ${styles.fieldBtnWide} ${field.flashFireActive ? styles.fieldBtnActive : ''}`}
                onClick={() => setField(f => ({ ...f, flashFireActive: !f.flashFireActive }))}
                title="Flash Fire activated — attacker's Fire moves get ×1.5 boost">
                🔥 Flash Fire ×
              </button>
            </div>
          </div>

          {/* DEFENDER PANEL */}
          <div className={styles.calcPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelRole}>🛡️ Defender</span>
            </div>

            <div className={styles.searchSection}>
              <label className={styles.label}>Pokémon</label>
              <PokemonAutocomplete
                placeholder="Search Pokémon..."
                allPokemon={allPokemon}
                onSelect={e => loadPokemon(e, 'defender')}
                disabled={defLoading}
              />
              {defLoading && <div className={styles.loadingText}>Loading...</div>}
            </div>

            <ArtworkCard panel={defender} role="defender" />

            {defender.pokemon && (
              <>
                {/* Level + Nature */}
                <div className={styles.row2col}>
                  <div>
                    <label className={styles.label}>Level</label>
                    <input type="number" min="1" max="100" className={styles.inputSmall}
                      value={defender.level}
                      onChange={e => setDefender(p => ({ ...p, level: Math.max(1, Math.min(100, parseInt(e.target.value)||50)) }))}
                    />
                  </div>
                  <div style={{ flex: 2 }}>
                    <label className={styles.label}>Nature</label>
                    <select className={styles.select} value={defender.nature}
                      onChange={e => setDefender(p => ({ ...p, nature: e.target.value }))}>
                      {ALL_25_NATURES.map(n => {
                        const tag = n.plus ? ` (+${STAT_SHORT[n.plus as StatKey]}/-${STAT_SHORT[n.minus as StatKey]})` : '';
                        return <option key={n.name} value={n.name}>{n.name}{tag}</option>;
                      })}
                    </select>
                  </div>
                </div>

                {/* Stats */}
                <StatRows panel={defender} setPanel={u => setDefender(p => ({ ...p, ...u }))} />

                {/* Stat Boosts */}
                <div className={styles.boostSection}>
                  <label className={styles.label}>Boosts</label>
                  <div className={styles.boostsRow}>
                    {(['attack','defense','special-attack','special-defense','speed'] as StatKey[]).map(k => (
                      <div key={k} className={styles.boostItem}>
                        <span className={styles.boostName}>{STAT_SHORT[k]}</span>
                        <div className={styles.boostCtrl}>
                          <button className={styles.boostBtn} onClick={() => setDefender(p => ({ ...p, boosts: { ...p.boosts, [k]: Math.max(-6, p.boosts[k]-1) } }))}>−</button>
                          <span className={`${styles.boostNum} ${defender.boosts[k] > 0 ? styles.bPos : defender.boosts[k] < 0 ? styles.bNeg : ''}`}>
                            {defender.boosts[k] > 0 ? `+${defender.boosts[k]}` : defender.boosts[k]}
                          </span>
                          <button className={styles.boostBtn} onClick={() => setDefender(p => ({ ...p, boosts: { ...p.boosts, [k]: Math.min(6, p.boosts[k]+1) } }))}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ability */}
                <div className={styles.section2}>
                  <label className={styles.label}>Ability</label>
                  <select className={styles.select} value={defender.ability}
                    onChange={e => setDefender(p => ({ ...p, ability: e.target.value }))}>
                    {defender.pokemon.abilities.map(a => (
                      <option key={a.name} value={a.name}>
                        {a.name.replace(/-/g, ' ')}{a.isHidden ? ' ★' : ''}
                        {ABILITY_EFFECTS[a.name] ? ` — ${ABILITY_EFFECTS[a.name].note}` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Item */}
                <div className={styles.section2}>
                  <label className={styles.label}>Held Item</label>
                  <select className={styles.select} value={defender.item}
                    onChange={e => setDefender(p => ({ ...p, item: e.target.value }))}>
                    {DAMAGE_ITEMS.map(item => (
                      <option key={item.name} value={item.name}>{item.label}{item.type ? ` (${item.type})` : ''} — {item.note}</option>
                    ))}
                  </select>
                </div>

                {/* Screens & Status */}
                <div className={styles.section2}>
                  <label className={styles.label}>Screens & Status</label>
                  <div className={styles.togglesRow}>
                    <button className={`${styles.toggleBtn} ${defender.lightScreen ? styles.toggleOn : ''}`}
                      onClick={() => setDefender(p => ({ ...p, lightScreen: !p.lightScreen }))}>
                      🌟 Light Screen
                    </button>
                    <button className={`${styles.toggleBtn} ${defender.reflect ? styles.toggleOn : ''}`}
                      onClick={() => setDefender(p => ({ ...p, reflect: !p.reflect }))}>
                      🪞 Reflect
                    </button>
                    <button className={`${styles.toggleBtn} ${defender.hasSubstitute ? styles.toggleOn : ''}`}
                      onClick={() => setDefender(p => ({ ...p, hasSubstitute: !p.hasSubstitute }))}>
                      🫧 Substitute
                    </button>
                  </div>
                </div>

                {/* HP Bar */}
                <div className={styles.section2}>
                  {(() => {
                    const maxHP = defStats?.hp ?? 0;
                    const pct = maxHP > 0 ? defender.currentHP / maxHP : 0;
                    return (
                      <>
                        <label className={styles.label}>HP: {defender.currentHP} / {maxHP}</label>
                        <input type="range" min="0" max={maxHP} value={defender.currentHP}
                          onChange={e => setDefender(p => ({ ...p, currentHP: parseInt(e.target.value) }))}
                          className={styles.sliderFull} aria-label="Defender current HP" />
                        <div className={styles.hpBar}>
                          <div className={styles.hpFill} style={{
                            width: `${Math.round(pct * 100)}%`,
                            background: pct > 0.5 ? '#4ade80' : pct > 0.2 ? '#facc15' : '#f87171',
                          }} />
                        </div>
                      </>
                    );
                  })()}
                </div>
              </>
            )}
          </div>
        </div>

        {/* ─── RESULTS ─── */}
        {dmgResult ? (
          <div className={styles.resultsCard}>
            {dmgResult.immune ? (
              <div style={{ textAlign: 'center', padding: '32px 16px' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🛡️</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#e8edf5', marginBottom: 8 }}>No Effect!</div>
                <div style={{ color: '#7a8a9a', fontSize: 14 }}>{dmgResult.immuneReason}</div>
              </div>
            ) : (<>
            {/* Headline */}
            <div className={styles.resultHeadline}>
              <span className={styles.atkName}>{dmgResult.atkName}</span>
              <span className={styles.usesText}> uses </span>
              <span className={styles.moveName2}>{selectedMove?.name.replace(/-/g, ' ')}</span>
              <span className={styles.usesText}> vs. </span>
              <span className={styles.defName}>{dmgResult.defName}</span>
            </div>

            {/* Type effectiveness badges */}
            <div className={styles.effRow}>
              {dmgResult.stab && <span className={styles.stabBadge}>STAB</span>}
              <span className={`${styles.effBadge} ${dmgResult.typeEff >= 2 ? styles.effSuper : dmgResult.typeEff === 0 ? styles.effImmune : dmgResult.typeEff < 1 ? styles.effResist : styles.effNeutral}`}>
                {dmgResult.typeEff === 0 ? 'No Effect' : `×${dmgResult.typeEff}`}
              </span>
              {field.weather !== 'none' && <span className={styles.condBadge}>{WEATHER_OPTIONS.find(w => w.id === field.weather)?.icon} {field.weather}</span>}
              {field.terrain !== 'none' && <span className={styles.condBadge}>{TERRAIN_OPTIONS.find(t => t.id === field.terrain)?.icon} {field.terrain} terrain</span>}
              {attacker.isBurned && selectedMove?.category === 'physical' && <span className={styles.condBadge}>🔥 Burned</span>}
              {field.criticalHit && <span className={styles.condBadge}>🎯 Crit</span>}
              {(defender.lightScreen || defender.reflect) && !field.criticalHit && <span className={styles.condBadge}>Screen active</span>}
            </div>

            {/* Intimidate note */}
            {dmgResult.intimidateNote && (
              <div style={{ fontSize: 12, color: '#f59e0b', background: 'rgba(245,158,11,0.1)', borderRadius: 6, padding: '4px 10px', marginBottom: 8 }}>
                ⚠️ {dmgResult.intimidateNote}
              </div>
            )}

            {/* Move power note for variable moves */}
            {(selectedMove?.name === 'gyro-ball' || selectedMove?.name === 'facade') && (
              <div style={{ fontSize: 12, color: '#4fc3f7', marginBottom: 8 }}>
                ⚡ Calculated power: {dmgResult.movePower}
              </div>
            )}

            {/* Big damage range */}
            <div className={styles.dmgRange}>
              <span className={styles.dmgNumbers}>{dmgResult.minDmg}–{dmgResult.maxDmg}</span>
              <span className={styles.dmgPct}>({dmgResult.minPct}%–{dmgResult.maxPct}% of {dmgResult.defHP} HP)</span>
            </div>

            {/* HKO indicator */}
            <div className={`${styles.hkoLabel} ${dmgResult.hko.includes('Guaranteed OHKO') ? styles.hkoOHKO : dmgResult.hko.includes('2HKO') ? styles.hko2HKO : styles.hkoSafe}`}>
              {dmgResult.hko}
            </div>

            {/* 16 rolls */}
            <div className={styles.rollsSection}>
              <div className={styles.rollsLabel}>All 16 damage rolls</div>
              <div className={styles.rolls}>
                {dmgResult.rolls.map((r, i) => (
                  <span key={i} className={`${styles.roll} ${i === 0 || i === 15 ? styles.rollHighlight : ''}`}>
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Speed */}
            <div className={styles.speedNote}>
              {field.trickRoom ? '🔄 ' : '⚡ '}{dmgResult.speedNote}
            </div>
            </>)}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⚔️</div>
            <div className={styles.emptyText}>Select both Pokémon and a move to calculate damage</div>
          </div>
        )}
      </div>
    </div>
  );
}
