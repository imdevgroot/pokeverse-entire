import TcgSetsClient from './TcgSetsClient';

export const revalidate = 86400;

export interface TcgSetWithSeries {
  id: string;
  name: string;
  logo?: string;
  symbol?: string;
  seriesId: string;
  seriesName: string;
  seriesIndex: number;
  setIndex: number;
  cardCount?: { total: number; official: number };
  legal?: { standard?: boolean; expanded?: boolean };
  hasImages: boolean; // whether TCGdex has card images for this set
}

async function fetchSetsWithSeries(): Promise<TcgSetWithSeries[]> {
  try {
    const seriesRes = await fetch('https://api.tcgdex.net/v2/en/series', {
      next: { revalidate: 86400 },
    });
    if (!seriesRes.ok) throw new Error('series fetch failed');
    const seriesList: { id: string; name: string }[] = await seriesRes.json();

    const seriesDetails = await Promise.all(
      seriesList.map(s =>
        fetch(`https://api.tcgdex.net/v2/en/series/${s.id}`, { next: { revalidate: 86400 } })
          .then(r => r.ok ? r.json() : null)
          .catch(() => null)
      )
    );

    const all: TcgSetWithSeries[] = [];

    seriesDetails.forEach((detail, seriesIndex) => {
      if (!detail?.sets) return;
      detail.sets.forEach((set: {
        id: string; name: string; logo?: string; symbol?: string;
        cardCount?: { total: number; official: number }; legal?: object;
      }, setIndex: number) => {
        // A set has images if it has a logo (good proxy — sets without card scans usually lack logos too)
        // and if cardCount.total > 0
        const hasImages = !!(set.logo && (set.cardCount?.total ?? 0) > 0);
        all.push({
          id: set.id,
          name: set.name,
          logo: set.logo,
          symbol: set.symbol,
          seriesId: detail.id,
          seriesName: detail.name,
          seriesIndex,
          setIndex,
          cardCount: set.cardCount,
          legal: set.legal as TcgSetWithSeries['legal'],
          hasImages,
        });
      });
    });

    return all.sort((a, b) =>
      b.seriesIndex !== a.seriesIndex
        ? b.seriesIndex - a.seriesIndex
        : b.setIndex - a.setIndex
    );
  } catch {
    return [];
  }
}

export default async function TcgSetsPage() {
  const sets = await fetchSetsWithSeries();
  return <TcgSetsClient initialSets={sets} />;
}
