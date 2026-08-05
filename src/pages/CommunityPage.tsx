import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessagesSquare } from "lucide-react";
import { communityPosts } from "../data/posts";
import { communityUsers } from "../data/people";
import { mockFetch } from "../lib/mockApi";
import { useDebounce } from "../lib/useDebounce";
import { useInfiniteScroll } from "../lib/useInfiniteScroll";
import { PostFilters, type CommunityFilterState } from "../components/community/PostFilters";
import { PostCard } from "../components/community/PostCard";
import { SkeletonGrid } from "../components/common/SkeletonCard";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import type { CommunityPost } from "../types";

const PAGE_SIZE = 6;

export function CommunityPage() {
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [reloadKey, setReloadKey] = useState(0);

  const filters: CommunityFilterState = {
    search: params.get("q") ?? "",
    category: params.get("category") ?? "all",
  };

  const debouncedSearch = useDebounce(filters.search, 300);

  const updateFilters = useCallback(
    (patch: Partial<CommunityFilterState>) => {
      const next = new URLSearchParams(params);
      const merged = { ...filters, ...patch };
      merged.search ? next.set("q", merged.search) : next.delete("q");
      merged.category !== "all" ? next.set("category", merged.category) : next.delete("category");
      setParams(next, { replace: true });
    },
    [params, filters, setParams]
  );

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    mockFetch(communityPosts)
      .then((data) => {
        if (cancelled) return;
        setPosts(data);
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
    return posts
      .filter((post) => post.caption.toLowerCase().includes(debouncedSearch.toLowerCase()))
      .filter((post) => filters.category === "all" || post.itemCategory === filters.category)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [posts, debouncedSearch, filters.category]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedSearch, filters.category]);

  const visiblePosts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const sentinelRef = useInfiniteScroll(
    useCallback(() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length)), [filtered.length]),
    status === "success" && hasMore
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-parchment-100">Community Feed</h1>
        <p className="text-sm text-sage-500">See what fellow collectors are sharing.</p>
      </div>

      <PostFilters filters={filters} onChange={updateFilters} />

      {status === "loading" && <SkeletonGrid count={6} />}

      {status === "error" && (
        <ErrorState onRetry={() => setReloadKey((k) => k + 1)} message="We couldn't load the community feed." />
      )}

      {status === "success" && filtered.length === 0 && (
        <EmptyState
          icon={MessagesSquare}
          title="No posts match your search"
          description="Try a different keyword or category."
          action={{ label: "Clear filters", onClick: () => updateFilters({ search: "", category: "all" }) }}
        />
      )}

      {status === "success" && filtered.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} user={communityUsers.find((u) => u.id === post.userId)} />
            ))}
          </div>
          {hasMore && (
            <div ref={sentinelRef} className="py-4">
              <SkeletonGrid count={3} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
