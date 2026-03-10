export interface NewsArticle {
  slug: string;
  title: string;
  tag: string;
  date: string;
  day: string;
  month: string;
  desc: string;
  hero?: string;
  content: string;
  relatedLinks?: { label: string; href: string }[];
}

const WW = "https://windswaves.pokemon.com/_images/feb_27_2026";
const FRLG_BASE = "https://www.pokemon.com/static-assets/content-assets/cms2/img/video-games/_tiles/2026/firered-version-leafgreen-version/announce/inline";

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "winds-waves-announced",
    title: "Pokemon Winds & Waves Officially Announced — Full Region Revealed",
    tag: "Winds & Waves",
    date: "Feb 27, 2026",
    day: "27",
    month: "Feb",
    desc: "A brand-new region inspired by the Pacific Northwest coastline and Norse mythology.",
    hero: `${WW}/p03_01.png`,
    content: `Pokemon Winds and Pokemon Waves were officially announced during the Pokemon Presents broadcast on Pokemon Day, February 27th 2026 — celebrating the 30th anniversary of the Pokemon franchise.

The two new titles mark the beginning of the tenth generation of Pokemon and will release exclusively on Nintendo Switch 2 in a simultaneous worldwide release in 2027.

The games feature an open world to explore, with beautiful windswept islands and a vast ocean with glittering waves that ebb and flow. The Pokemon that live in harmony with this region's lush environment have developed their own unique ecosystems.

Three brand-new starter Pokemon were revealed: Browt (Grass), Pombon (Fire), and Gecqua (Water). Additionally, two special Pikachu variants — Mr. Windychu and Ms. Wavychu — were shown in the reveal trailer.

The player's character outfit will differ between versions, adding an additional layer of personalization to the classic version-based experience.`,
    relatedLinks: [
      { label: "Full Winds & Waves Page", href: "/winds-waves" },
      { label: "Starter Pokemon Details", href: "/winds-waves#starters" },
      { label: "Announcement Trailer", href: "/winds-waves#trailer" },
    ],
  },
  {
    slug: "tidal-surge-tcg-revealed",
    title: "New TCG Set 'Tidal Surge' Revealed — 200+ Cards",
    tag: "TCG",
    date: "Mar 7, 2026",
    day: "7",
    month: "Mar",
    desc: "The upcoming TCG set includes 12 new ex cards, 4 VMAX reprints, and a special golden Lugia illustration rare.",
    content: `The Pokemon Company International revealed the upcoming Trading Card Game expansion Tidal Surge, set to release alongside promotional support for Pokemon Winds and Pokemon Waves.

The set includes over 200 cards, featuring 12 brand-new Pokemon ex cards, 4 VMAX reprints from previous sets, and a highly anticipated golden illustration rare Lugia card.

Pre-release events are scheduled for April 18-21 at local game stores worldwide. Players who participate in pre-release will receive a sealed kit containing booster packs and an exclusive promo card.

The Tidal Surge set continues the theme of oceanic Pokemon, featuring several Water-type and Flying-type Pokemon at the forefront, tying directly into the announcement of Pokemon Winds and Waves.`,
    relatedLinks: [
      { label: "Browse TCG Sets", href: "/tcg/sets" },
      { label: "Card of the Day", href: "/tcg/sets" },
    ],
  },
  {
    slug: "firered-leafgreen-switch-release",
    title: "FireRed & LeafGreen Available Now on Nintendo Switch",
    tag: "FireRed / LeafGreen",
    date: "Feb 27, 2026",
    day: "27",
    month: "Feb",
    desc: "The classic Kanto remakes launched on Nintendo eShop on Pokemon Day as a surprise reveal.",
    hero: `${FRLG_BASE}/01.png`,
    content: `Pokemon FireRed Version and Pokemon LeafGreen Version were surprise-released on Nintendo Switch on February 27th, 2026 — immediately following the conclusion of the Pokemon Presents broadcast marking the 30th anniversary of the Pokemon franchise.

The games are available as Nintendo eShop-exclusive downloads for Nintendo Switch. These classic remakes of Pokemon Red and Pokemon Green, originally released for Game Boy Advance in 2004, bring the full Kantonian adventure to a modern platform.

Players will be able to revisit the classic story and Pokemon of Pokemon Red and Pokemon Blue with the updated graphics known from the GBA originals, complete with the excitement of the Sevii Islands that were introduced in the FireRed and LeafGreen releases.

Players can also look forward to trading Pokemon, battling each other, and more using local communication features on Nintendo Switch. Whether you enjoyed these games over 20 years ago or are picking them up for the first time, the region that started everything is back.

Key features include the complete Kanto Pokedex, the Sevii Islands post-game content, updated GBA-era graphics, and local multiplayer trading and battling support.`,
    relatedLinks: [
      { label: "FireRed & LeafGreen Page", href: "/frlg" },
      { label: "Kanto Pokedex", href: "/pokedex?gen=1" },
    ],
  },
  {
    slug: "horizons-season-2-leaked",
    title: "Pokemon Horizons Season 2 Episode List Leaked",
    tag: "Horizons",
    date: "Mar 6, 2026",
    day: "6",
    month: "Mar",
    desc: "A full episode list for the upcoming season has leaked, revealing the return of a fan-favorite character.",
    content: `A comprehensive episode list for Pokemon Horizons Season 2 has surfaced online, reportedly sourced from early promotional material distributed to broadcast partners.

The leaked list spans 26 episodes and includes what appears to be a multi-episode arc featuring the return of Ash Ketchum as a special guest character — marking the character's first appearance in the new-era anime format.

The season is said to continue following Liko and Roy alongside Captain Pikachu as they investigate the Rising Volt Tacklers' new mission. New Legendary Pokemon encounters are reportedly included in the second half of the season.

The Pokemon Company has not officially confirmed or denied the leak. An official Season 2 announcement is expected in the coming months.`,
    relatedLinks: [
      { label: "Pokemon Horizons Page", href: "/horizons" },
    ],
  },
  {
    slug: "pokeopia-go-crossover",
    title: "Pokeopia x Pokemon GO Crossover Event Announced",
    tag: "Pokeopia",
    date: "Mar 4, 2026",
    day: "4",
    month: "Mar",
    desc: "Special GO event lets you transfer city Pokemon to Pokeopia — event runs April 1-15.",
    content: `The Pokemon Company announced a crossover event between Pokemon Pokopia and Pokemon GO, running from April 1st through April 15th, 2026.

During the event, players can link their Pokemon GO account to their Pokopia save file and transfer select Pokemon caught in GO directly to their Pokopia world as permanent residents. Transferred Pokemon will arrive with special dialogue and unique items exclusive to the crossover event.

Featured Pokemon for the event include Jigglypuff, Togepi, Marill, and Castform — all Pokemon that fit naturally into the cozy world of Pokopia.

Additionally, Pokemon GO players will receive Pokopia-themed avatar items and a special Ditto encounter tied to the crossover.`,
    relatedLinks: [
      { label: "Pokemon Pokeopia Page", href: "/pokeopia" },
    ],
  },
  {
    slug: "vgc-2026-spring-invitational",
    title: "VGC 2026 Spring Invitational Results — Top 8 Teams",
    tag: "Competitive",
    date: "Mar 3, 2026",
    day: "3",
    month: "Mar",
    desc: "Miraidon and Chien-Pao dominate the Top 8 at the Spring Invitational in Charlotte, NC.",
    content: `The 2026 VGC Spring Invitational concluded in Charlotte, North Carolina with a dominant performance from restricted-format teams featuring Miraidon and Chien-Pao.

The top 8 finalists all ran variants of what analysts are calling the "TeraStorm" archetype — pairing Miraidon's Electric Surge ability with Chien-Pao's Sword of Ruin to create massive damage output from Turn 1.

The winner, competing under the handle "STORMCLOUD," defeated their opponent in a 2-0 series finale using a Tera Ground Miraidon as a surprise counter to the mirror match.

The Spring Invitational marks the first major event of the 2026 season and provides valuable CP toward the World Championship qualification. The next major event is scheduled for May in Toronto, Canada.`,
    relatedLinks: [
      { label: "Damage Calculator", href: "/tools/damage" },
      { label: "Team Builder", href: "/tools/team-weakness" },
    ],
  },
  {
    slug: "winds-waves-preorder-bonuses",
    title: "Winds & Waves Pre-Order Bonuses Revealed",
    tag: "Winds & Waves",
    date: "Mar 2, 2026",
    day: "2",
    month: "Mar",
    desc: "Pre-order bonuses include a shiny Starter, a special Poke Ball set, and a digital artbook.",
    hero: `${WW}/p03_05.png`,
    content: `The Pokemon Company revealed the pre-order bonus details for Pokemon Winds and Pokemon Waves, with multiple tiers available at retail and digital storefronts.

All pre-orders regardless of retailer include a shiny version of your chosen starter Pokemon — Browt, Pombon, or Gecqua — redeemable via Mystery Gift from launch day.

The Standard Edition ($69.99) includes the game and the shiny starter code. The Collector's Edition ($119.99) adds an exclusive 5-piece Poke Ball set with Winds and Waves-themed designs, a 200+ page digital artbook, and early access to the Legendary Pokemon associated with your version.

Digital pre-orders through the Nintendo eShop include a 3-day early access period beginning three days before the official worldwide release.

No official release date has been confirmed beyond the 2027 window announced at Pokemon Day.`,
    relatedLinks: [
      { label: "Full Winds & Waves Page", href: "/winds-waves" },
      { label: "Pre-Order Info", href: "/winds-waves#preorder" },
    ],
  },
  {
    slug: "tidal-surge-prerelease-dates",
    title: "Tidal Surge Pre-Release Dates Announced — April 18-21",
    tag: "TCG",
    date: "Mar 1, 2026",
    day: "1",
    month: "Mar",
    desc: "Local game stores worldwide can now sign up to host the Tidal Surge Pre-Release event.",
    content: `The Pokemon Company International confirmed that the Tidal Surge TCG pre-release window will run from April 18-21, 2026, with local game stores worldwide now able to register to host events through the Official Tournament Software platform.

Each participating player at a pre-release event will receive a build-and-battle kit containing 4 booster packs, 1 evolution pack, a promo card, and a deck box — all themed around the Tidal Surge set's oceanic motif.

Pre-releases will be run in the Build & Battle format, where players open their kits and construct 40-card decks on the spot to compete in 3-4 rounds of Swiss play.

The official release of Tidal Surge is set for April 25, 2026, with booster boxes, elite trainer boxes, and collection sets all available at launch.`,
    relatedLinks: [
      { label: "Browse TCG Sets", href: "/tcg/sets" },
    ],
  },
];

export function getArticle(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}
