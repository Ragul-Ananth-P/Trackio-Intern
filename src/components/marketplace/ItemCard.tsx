import { Link } from "react-router-dom";
import { Heart, BookmarkPlus, MapPin } from "lucide-react";
import type { MarketItem, Seller } from "../../types";
import { LazyImage } from "../common/LazyImage";
import { ConditionBadge } from "../common/ConditionBadge";
import { PriceTag } from "../common/PriceTag";
import { CatalogNumber } from "../common/CatalogNumber";
import { itemImageUrl } from "../../lib/image";
import { useAppState } from "../../context/AppStateContext";

interface ItemCardProps {
  item: MarketItem;
  seller?: Seller;
  view?: "grid" | "list";
}

export function ItemCard({ item, seller, view = "grid" }: ItemCardProps) {
  const { favorites, toggleFavorite, addToCollection, isInCollection } = useAppState();
  const isFavorite = favorites.includes(item.id);
  const inWishlist = isInCollection(item.id, "wishlist");

  const actions = (
    <div className="flex items-center gap-1.5">
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(item.id);
        }}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
        className={`rounded-full border p-1.5 transition ${
          isFavorite
            ? "border-burgundy-500 bg-burgundy-500 text-parchment-50"
            : "border-parchment-300 text-sage-500 hover:text-burgundy-500 dark:border-ledger-700"
        }`}
      >
        <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          addToCollection(item.id, "wishlist");
        }}
        aria-pressed={inWishlist}
        aria-label="Add to wishlist"
        className={`rounded-full border p-1.5 transition ${
          inWishlist
            ? "border-brass-500 bg-brass-500 text-ledger-950"
            : "border-parchment-300 text-sage-500 hover:text-brass-600 dark:border-ledger-700"
        }`}
      >
        <BookmarkPlus size={14} />
      </button>
    </div>
  );

  if (view === "list") {
    return (
      <Link
        to={`/marketplace/${item.id}`}
        className="flex gap-3 rounded-lg border border-parchment-300 bg-parchment-50 p-2 transition hover:border-brass-500 dark:border-ledger-700 dark:bg-ledger-900"
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
          <LazyImage src={itemImageUrl(item.imageSeed, item.imageBroken)} alt={item.title} className="h-full w-full" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div>
            <p className="truncate font-display text-sm font-medium text-ink-900 dark:text-parchment-100">{item.title}</p>
            <p className="text-xs text-sage-500">{item.category}</p>
          </div>
          <div className="flex items-center justify-between">
            <PriceTag price={item.price} />
            <ConditionBadge condition={item.condition} />
          </div>
        </div>
        <div className="flex flex-col justify-center">{actions}</div>
      </Link>
    );
  }

  return (
    <Link
      to={`/marketplace/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-parchment-300 bg-parchment-50 transition hover:border-brass-500 hover:shadow-md dark:border-ledger-700 dark:bg-ledger-900"
    >
      <div className="relative aspect-square">
        <CatalogNumber id={item.id} />
        <LazyImage src={itemImageUrl(item.imageSeed, item.imageBroken)} alt={item.title} className="h-full w-full" />
        <div className="absolute right-2 top-2 z-10">{actions}</div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-2 font-display text-sm font-medium leading-snug text-ink-900 dark:text-parchment-100">
            {item.title}
          </p>
        </div>
        <p className="text-xs text-sage-500">{item.category}</p>
        <div className="mt-auto flex items-center justify-between pt-1">
          <PriceTag price={item.price} />
          <ConditionBadge condition={item.condition} />
        </div>
        {seller && (
          <p className="flex items-center gap-1 truncate text-[11px] text-sage-500">
            <MapPin size={11} className="shrink-0" />
            {seller.name} · {seller.location}
          </p>
        )}
      </div>
    </Link>
  );
}
