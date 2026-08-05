import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PackageSearch } from "lucide-react";
import { marketItems } from "../data/items";
import { sellers } from "../data/people";
import { mockFetch } from "../lib/mockApi";
import { useDebounce } from "../lib/useDebounce";
import { useInfiniteScroll } from "../lib/useInfiniteScroll";
import { ItemFilters, type MarketplaceFilterState } from "../components/marketplace/ItemFilters";
import { ItemCard } from "../components/marketplace/ItemCard";
import { SkeletonGrid } from "../components/common/SkeletonCard";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import type { MarketItem } from "../types";

const PAGE_SIZE = 8;

export function MarketplacePage() {
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [items, setItems] = useState<MarketItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [reloadKey, setReloadKey] = useState(0);

  const filters: MarketplaceFilterState = {
    search: params.get("q") ?? "",
    category: params.get("category") ?? "all",
    condition: params.get("condition") ?? "all",
    sort: params.get("sort") ?? "newest",
    view: (params.get("view") as "grid" | "list") ?? "grid",
  };

  const debouncedSearch = useDebounce(filters.search, 300);

  const updateFilters = useCallback(
    (patch: Partial<MarketplaceFilterState>) => {
      const next = new URLSearchParams(params);
      const merged = { ...filters, ...patch };
      merged.search ? next.set("q", merged.search) : next.delete("q");
      merged.category !== "all" ? next.set("category", merged.category) : next.delete("category");
      merged.condition !== "all" ? next.set("condition", merged.condition) : next.delete("condition");
      merged.sort !== "newest" ? next.set("sort", merged.sort) : next.delete("sort");
      merged.view !== "grid" ? next.set("view", merged.view) : next.delete("view");
      setParams(next, { replace: true });
    },
    [params, filters, setParams]
  );

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    mockFetch(marketItems)
      .then((data) => {
        if (cancelled) return;
        setItems(data);
        setStatus("success");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const filtered = useMemo(() => {
    let result = items.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = filters.category === "all" || item.category === filters.category;
      const matchesCondition = filters.condition === "all" || item.condition === filters.condition;
      return matchesSearch && matchesCategory && matchesCondition;
    });

    result = [...result].sort((a, b) => {
      if (filters.sort === "price-asc") return a.price - b.price;
      if (filters.sort === "price-desc") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [items, debouncedSearch, filters.category, filters.condition, filters.sort]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedSearch, filters.category, filters.condition, filters.sort]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const sentinelRef = useInfiniteScroll(
    useCallback(() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length)), [filtered.length]),
    status === "success" && hasMore
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-parchment-100">Marketplace</h1>
        <p className="text-sm text-sage-500">Browse collectibles listed by the community.</p>
      </div>

      <ItemFilters filters={filters} onChange={updateFilters} />

      {status === "loading" && <SkeletonGrid />}

      {status === "error" && <ErrorState onRetry={() => setReloadKey((k) => k + 1)} message="We couldn't load the marketplace listings. Check your connection and try again." />}

      {status === "success" && filtered.length === 0 && (
        <EmptyState
          icon={PackageSearch}
          title="No listings match your search"
          description="Try a different keyword, or clear your filters to see everything on offer."
          action={{
            label: "Clear filters",
            onClick: () => updateFilters({ search: "", category: "all", condition: "all" }),
          }}
        />
      )}

      {status === "success" && filtered.length > 0 && (
        <>
          <p className="text-xs text-sage-500">{filtered.length} listing{filtered.length === 1 ? "" : "s"} found</p>
          <div className={filters.view === "grid" ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" : "flex flex-col gap-2"}>
            {visibleItems.map((item) => (
              <ItemCard key={item.id} item={item} seller={sellers.find((s) => s.id === item.sellerId)} view={filters.view} />
            ))}
          </div>
          {hasMore && (
            <div ref={sentinelRef} className="py-4">
              <SkeletonGrid count={4} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
