'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import styles from './items.module.css';

interface Item {
  id: number;
  name: string;
  category: string;
  categoryLabel: string;
  sprite: string;
  effect: string;
  flingPower: number | null;
}

interface ItemDetail extends Item {
  fullEffect: string;
  flingEffect: string;
  cost: number | null;
}

const CATEGORIES = [
  { value: '', label: 'All Items' },
  { value: 'held-items', label: 'Held Items' },
  { value: 'berries', label: 'Berries' },
  { value: 'medicine', label: 'Medicine' },
  { value: 'pokeballs', label: 'Poké Balls' },
  { value: 'machines', label: 'TMs & HMs' },
  { value: 'evolution', label: 'Evolution' },
  { value: 'battle-items', label: 'Battle Items' },
  { value: 'key-items', label: 'Key Items' },
];

const CATEGORY_COLORS: Record<string, string> = {
  'held-items': '#7c3aed',
  berries: '#16a34a',
  medicine: '#0891b2',
  pokeballs: '#dc2626',
  machines: '#d97706',
  evolution: '#9333ea',
  'battle-items': '#ef4444',
  'key-items': '#4f46e5',
};

function ItemCard({ item, expanded, onToggle }: {
  item: Item;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [detail, setDetail] = useState<ItemDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  useEffect(() => {
    if (!expanded || detail) return;
    setLoadingDetail(true);
    fetch(`https://pokeapi.co/api/v2/item/${item.id}`)
      .then((r) => r.json())
      .then((data) => {
        setDetail({
          ...item,
          fullEffect: data.effect_entries?.find((e: any) => e.language.name === 'en')?.effect ?? '',
          flingEffect: data.fling_effect?.name?.replace(/-/g, ' ') ?? '',
          cost: data.cost ?? null,
        });
      })
      .catch(() => {})
      .finally(() => setLoadingDetail(false));
  }, [expanded, item, detail]);

  const displayName = item.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const catColor = CATEGORY_COLORS[item.category] ?? '#4fc3f7';

  return (
    <div
      className={`${styles.itemCard} ${expanded ? styles.itemCardExpanded : ''}`}
    >
      <div className={styles.itemCardInner} onClick={onToggle}>
        <div className={styles.itemSpriteWrap}>
          {item.sprite ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.sprite} alt={displayName} className={styles.itemSprite} />
          ) : (
            <div className={styles.itemSpritePlaceholder}>?</div>
          )}
        </div>
        <div className={styles.itemInfo}>
          <div className={styles.itemName}>{displayName}</div>
          <span className={styles.itemCatBadge} style={{ background: `${catColor}22`, color: catColor, borderColor: `${catColor}44` }}>
            {item.categoryLabel}
          </span>
          {item.effect && (
            <p className={styles.itemEffect}>{item.effect}</p>
          )}
        </div>
        <div className={styles.itemChevron}>{expanded ? '▲' : '▼'}</div>
      </div>

      {expanded && (
        <div className={styles.itemExpanded}>
          {loadingDetail ? (
            <div className={styles.detailLoading}>Loading…</div>
          ) : (
            <div className={styles.detailContent}>
              {detail?.fullEffect && (
                <p className={styles.fullEffect}>{detail.fullEffect}</p>
              )}
              <div className={styles.detailChips}>
                {detail?.cost != null && detail.cost > 0 && (
                  <span className={styles.chip}>💰 Buy: ₽{detail.cost.toLocaleString()}</span>
                )}
                {item.flingPower != null && (
                  <span className={styles.chip}>Fling Power: {item.flingPower}</span>
                )}
                {detail?.flingEffect && (
                  <span className={styles.chip}>Fling Effect: {detail.flingEffect}</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonSprite} />
      <div className={styles.skeletonInfo}>
        <div className={styles.skeletonName} />
        <div className={styles.skeletonBadge} />
        <div className={styles.skeletonEffect} />
      </div>
    </div>
  );
}

export default function ItemsClient() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const [pendingSearch, setPendingSearch] = useState('');
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const fetchItems = useCallback(async (off: number, q: string, cat: string, append = false) => {
    if (off === 0) setLoading(true);
    else setLoadingMore(true);
    try {
      let url: string;
      if (cat) {
        // Use category-specific endpoint for accurate results
        const params = new URLSearchParams({ category: cat, limit: '40', offset: String(off) });
        url = `/api/items-by-category?${params}`;
      } else {
        const params = new URLSearchParams({
          limit: '40',
          offset: String(off),
          ...(q ? { search: q } : {}),
        });
        url = `/api/items?${params}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      const newItems = data.items ?? [];
      if (append) {
        setItems((prev) => [...prev, ...newItems]);
      } else {
        setItems(newItems);
      }
      setTotal(data.total ?? 0);
      setOffset(off + newItems.length);
    } catch {}
    setLoading(false);
    setLoadingMore(false);
  }, []);

  useEffect(() => {
    setOffset(0);
    fetchItems(0, pendingSearch, categoryFilter);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingSearch, categoryFilter]);

  const handleSearch = (val: string) => {
    setSearch(val);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => setPendingSearch(val), 400);
  };

  return (
    <div className={styles.page}>
      {/* Red top bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <div className={styles.dots}>
            <div className={styles.dotRed} />
            <div className={styles.dotYellow} />
            <div className={styles.dotGreen} />
          </div>
          <div className={styles.divider} />
          <span className={styles.topBarTitle}>Items Database</span>
        </div>
        <div className={styles.topBarRight}>
          <Link href="/pokedex" className={styles.topBarLink}>← Pokédex</Link>
        </div>
      </div>
      <div className={styles.accentLine} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Items Database</h1>
          <p className={styles.subtitle}>
            {categoryFilter
              ? `${total.toLocaleString()} ${CATEGORIES.find(c => c.value === categoryFilter)?.label ?? ''} items`
              : `${total.toLocaleString()} items across all games`}
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <input
            type="search"
            placeholder="Search items…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className={styles.searchInput}
          />
          <div className={styles.categoryTabs}>
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                className={`${styles.catTab} ${categoryFilter === c.value ? styles.catTabActive : ''}`}
                onClick={() => { setCategoryFilter(c.value); setOffset(0); }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className={styles.grid}>
            {Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : items.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🎒</div>
            <p className={styles.emptyText}>No items found. Try a different search or filter.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                expanded={expandedItem === item.id}
                onToggle={() => setExpandedItem((prev) => prev === item.id ? null : item.id)}
              />
            ))}
          </div>
        )}

        {offset < total && !loading && (
          <div className={styles.loadMoreRow}>
            <button
              className={styles.loadMoreBtn}
              onClick={() => fetchItems(offset, pendingSearch, categoryFilter, true)}
              disabled={loadingMore}
            >
              {loadingMore ? 'Loading…' : `Load More Items (${total - offset} remaining)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
