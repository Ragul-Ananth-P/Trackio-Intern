import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, MapPin, Star, Check } from "lucide-react";
import { marketItems } from "../data/items";
import { sellers } from "../data/people";
import { mockFetch } from "../lib/mockApi";
import { LazyImage } from "../components/common/LazyImage";
import { ConditionBadge } from "../components/common/ConditionBadge";
import { PriceTag } from "../components/common/PriceTag";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { itemImageUrl, avatarUrl } from "../lib/image";
import { useAppState } from "../context/AppStateContext";
import type { MarketItem } from "../types";

export function ItemDetailPage() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "success" | "error" | "not-found">("loading");
  const [item, setItem] = useState<MarketItem | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const { favorites, toggleFavorite, addToCollection, isInCollection } = useAppState();

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    const found = marketItems.find((i) => i.id === itemId) ?? null;
    if (!found) {
      setStatus("not-found");
      return;
    }
    mockFetch(found)
      .then((data) => {
        if (cancelled) return;
        setItem(data);
        setStatus("success");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [itemId, reloadKey]);

  if (status === "loading") {
    return <div className="skeleton h-96 w-full rounded-lg" />;
  }

  if (status === "not-found") {
    return (
      <EmptyState
        title="Listing not found"
        description="This item may have been removed or sold."
        action={{ label: "Back to marketplace", onClick: () => navigate("/marketplace") }}
      />
    );
  }

  if (status === "error") {
    return <ErrorState onRetry={() => setReloadKey((k) => k + 1)} message="We couldn't load this listing." />;
  }

  if (!item) return null;

  const seller = sellers.find((s) => s.id === item.sellerId);
  const isFavorite = favorites.includes(item.id);
  const inOwned = isInCollection(item.id, "owned");
  const inWishlist = isInCollection(item.id, "wishlist");
  const inSelling = isInCollection(item.id, "selling");

  return (
    <div className="flex flex-col gap-5">
      <Link to="/marketplace" className="flex w-fit items-center gap-1 text-sm text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100">
        <ArrowLeft size={15} /> Back to marketplace
      </Link>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg border border-parchment-300 dark:border-ledger-700">
          <LazyImage src={itemImageUrl(item.imageSeed, item.imageBroken)} alt={item.title} className="h-full w-full" />
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <p className="font-mono text-xs text-brass-500">{item.category}</p>
            <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-parchment-100">{item.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <PriceTag price={item.price} />
            <ConditionBadge condition={item.condition} />
          </div>

          <p className="text-sm leading-relaxed text-ink-700 dark:text-parchment-200">{item.description}</p>

          {seller && (
            <div className="flex items-center gap-3 rounded-lg border border-parchment-300 p-3 dark:border-ledger-700">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <LazyImage src={avatarUrl(seller.avatarSeed)} alt={seller.name} className="h-full w-full" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900 dark:text-parchment-100">{seller.name}</p>
                <p className="flex items-center gap-1 text-xs text-sage-500">
                  <MapPin size={11} /> {seller.location}
                </p>
              </div>
              <span className="flex items-center gap-1 font-mono text-xs text-brass-500">
                <Star size={12} fill="currentColor" /> {seller.rating.toFixed(1)}
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => addToCollection(item.id, "owned")}
              className="flex items-center gap-1.5 rounded-md bg-brass-500 px-4 py-2 text-sm font-medium text-ledger-950 transition hover:bg-brass-600"
            >
              {inOwned && <Check size={14} />} {inOwned ? "In your collection" : "Add to Collection"}
            </button>
            <button
              onClick={() => addToCollection(item.id, "wishlist")}
              className="flex items-center gap-1.5 rounded-md border border-brass-500 px-4 py-2 text-sm font-medium text-brass-600 transition hover:bg-brass-500 hover:text-ledger-950 dark:text-brass-400"
            >
              {inWishlist && <Check size={14} />} {inWishlist ? "In wishlist" : "Add to Wishlist"}
            </button>
            <button
              onClick={() => addToCollection(item.id, "selling")}
              className="flex items-center gap-1.5 rounded-md border border-parchment-300 px-4 py-2 text-sm font-medium text-ink-900 transition hover:border-brass-500 dark:border-ledger-700 dark:text-parchment-100"
            >
              {inSelling && <Check size={14} />} {inSelling ? "Listed as selling" : "Mark as Selling"}
            </button>
            <button
              onClick={() => toggleFavorite(item.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
              className={`flex items-center justify-center rounded-md border p-2.5 transition ${
                isFavorite ? "border-burgundy-500 bg-burgundy-500 text-parchment-50" : "border-parchment-300 text-sage-500 hover:text-burgundy-500 dark:border-ledger-700"
              }`}
            >
              <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
