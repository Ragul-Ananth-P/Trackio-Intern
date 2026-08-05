import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PackageOpen } from "lucide-react";
import { marketItems } from "../data/items";
import { useDebounce } from "../lib/useDebounce";
import { useAppState } from "../context/AppStateContext";
import { CollectionTabs } from "../components/collection/CollectionTabs";
import { CollectionItemCard } from "../components/collection/CollectionItemCard";
import { SearchBar } from "../components/common/SearchBar";
import { FilterSelect } from "../components/common/FilterSelect";
import { EmptyState } from "../components/common/EmptyState";
import { SkeletonGrid } from "../components/common/SkeletonCard";
import { categories } from "../data/items";
import type { CollectionType } from "../types";

export function MyCollectionPage() {
  const { collections } = useAppState();
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  const active = (params.get("tab") as CollectionType) ?? "owned";
  const search = params.get("cq") ?? "";
  const category = params.get("ccategory") ?? "all";
  const sort = params.get("csort") ?? "date-desc";
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      const isDefault =
        (key === "tab" && value === "owned") ||
        (key === "cq" && value === "") ||
        (key === "ccategory" && value === "all") ||
        (key === "csort" && value === "date-desc");
      if (isDefault) next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace: true });
  };

  const counts = useMemo(() => {
    const base: Record<CollectionType, number> = { owned: 0, wishlist: 0, selling: 0 };
    collections.forEach((c) => {
      base[c.collectionType] += 1;
    });
    return base;
  }, [collections]);

  const entriesForTab = useMemo(() => collections.filter((c) => c.collectionType === active), [collections, active]);

  const enriched = useMemo(
    () =>
      entriesForTab
        .map((entry) => ({ entry, item: marketItems.find((i) => i.id === entry.itemId) }))
        .filter((e) => e.item !== undefined),
    [entriesForTab]
  );

  const filtered = useMemo(() => {
    let result = enriched.filter(({ item }) => {
      const matchesSearch = item!.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = category === "all" || item!.category === category;
      return matchesSearch && matchesCategory;
    });

    result = [...result].sort((a, b) => {
      if (sort === "value-desc") return b.entry.estimatedValue - a.entry.estimatedValue;
      if (sort === "value-asc") return a.entry.estimatedValue - b.entry.estimatedValue;
      if (sort === "title-asc") return a.item!.title.localeCompare(b.item!.title);
      if (sort === "date-asc") return new Date(a.entry.dateAdded).getTime() - new Date(b.entry.dateAdded).getTime();
      return new Date(b.entry.dateAdded).getTime() - new Date(a.entry.dateAdded).getTime();
    });

    return result;
  }, [enriched, debouncedSearch, category, sort]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-parchment-100">My Collection</h1>
        <p className="text-sm text-sage-500">Track what you own, want, and are selling.</p>
      </div>

      <CollectionTabs active={active} counts={counts} onChange={(type) => update({ tab: type })} />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchBar value={search} onChange={(v) => update({ cq: v })} placeholder="Search your collection…" />
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Category"
            value={category}
            onChange={(v) => update({ ccategory: v })}
            options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c, label: c }))]}
          />
          <FilterSelect
            label="Sort"
            value={sort}
            onChange={(v) => update({ csort: v })}
            options={[
              { value: "date-desc", label: "Recently added" },
              { value: "date-asc", label: "Oldest added" },
              { value: "value-desc", label: "Value: high to low" },
              { value: "value-asc", label: "Value: low to high" },
              { value: "title-asc", label: "Title A–Z" },
            ]}
          />
        </div>
      </div>

      {loading && <SkeletonGrid count={4} />}

      {!loading && entriesForTab.length === 0 && (
        <EmptyState
          icon={PackageOpen}
          title={`Your ${active} collection is empty`}
          description="Browse the marketplace and add items to start building this collection."
        />
      )}

      {!loading && entriesForTab.length > 0 && filtered.length === 0 && (
        <EmptyState
          title="No items match your search"
          description="Try a different keyword or category filter."
          action={{ label: "Clear filters", onClick: () => update({ cq: "", ccategory: "all" }) }}
        />
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map(({ entry, item }) => (
            <CollectionItemCard key={entry.id} entry={entry} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
