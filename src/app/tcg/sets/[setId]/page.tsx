import TcgSetDetailClient from './TcgSetDetailClient';

export const revalidate = 86400;

async function fetchSetData(setId: string) {
  try {
    const res = await fetch(`https://api.tcgdex.net/v2/en/sets/${setId}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(`TCGdex ${res.status}`);
    const data = await res.json();
    return { setData: data, cards: data.cards ?? [] };
  } catch {
    return { setData: null, cards: [] };
  }
}

export default async function TcgSetDetailPage({ params }: { params: Promise<{ setId: string }> }) {
  const { setId } = await params;
  const { setData, cards } = await fetchSetData(setId);
  return <TcgSetDetailClient setId={setId} initialSetData={setData} initialCards={cards} />;
}
