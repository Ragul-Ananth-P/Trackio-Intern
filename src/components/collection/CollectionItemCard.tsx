import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightLeft, Trash2 } from "lucide-react";
import type { CollectionEntry, MarketItem } from "../../types";
import { LazyImage } from "../common/LazyImage";
import { itemImageUrl } from "../../lib/image";
import { MoveItemModal } from "./MoveItemModal";
import { useAppState } from "../../context/AppStateContext";

interface CollectionItemCardProps {
  entry: CollectionEntry;
  item?: MarketItem;
}

export function CollectionItemCard({ entry, item }: CollectionItemCardProps) {
  const { removeFromCollection, moveItem } = useAppState();
  const [showMove, setShowMove] = useState(false);

  if (!item) return null;

  const dateAdded = new Date(entry.dateAdded).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-parchment-300 bg-parchment-50 dark:border-ledger-700 dark:bg-ledger-900">
      <Link to={`/marketplace/${item.id}`} className="aspect-square">
        <LazyImage src={itemImageUrl(item.imageSeed, item.imageBroken)} alt={item.title} className="h-full w-full" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link to={`/marketplace/${item.id}`} className="line-clamp-2 font-display text-sm font-medium text-ink-900 hover:text-brass-600 dark:text-parchment-100">
          {item.title}
        </Link>
        <p className="text-xs text-sage-500">{item.category}</p>
        <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-sage-500">
          <span>Added {dateAdded}</span>
          <span className="font-semibold text-brass-600 dark:text-brass-400">${entry.estimatedValue.toLocaleString()}</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button
            onClick={() => setShowMove(true)}
            className="flex flex-1 items-center justify-center gap-1 rounded-md border border-parchment-300 py-1.5 text-xs text-ink-900 hover:border-brass-500 dark:border-ledger-700 dark:text-parchment-100"
          >
            <ArrowRightLeft size={13} /> Move
          </button>
          <button
            onClick={() => removeFromCollection(entry.id)}
            aria-label="Remove from collection"
            className="flex items-center justify-center rounded-md border border-parchment-300 p-1.5 text-burgundy-500 hover:border-burgundy-500 dark:border-ledger-700"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      {showMove && (
        <MoveItemModal
          currentType={entry.collectionType}
          onClose={() => setShowMove(false)}
          onMove={(type) => {
            moveItem(entry.id, type);
            setShowMove(false);
          }}
        />
      )}
    </div>
  );
}
