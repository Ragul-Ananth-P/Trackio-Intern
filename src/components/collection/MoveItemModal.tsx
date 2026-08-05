import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { CollectionType } from "../../types";

interface MoveItemModalProps {
  currentType: CollectionType;
  onClose: () => void;
  onMove: (type: CollectionType) => void;
}

const options: { type: CollectionType; label: string; hint: string }[] = [
  { type: "owned", label: "Owned", hint: "Items already in your possession" },
  { type: "wishlist", label: "Wishlist", hint: "Items you're hoping to acquire" },
  { type: "selling", label: "Selling", hint: "Items you're listing for sale" },
];

export function MoveItemModal({ currentType, onClose, onMove }: MoveItemModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 px-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="move-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-lg border border-parchment-300 bg-parchment-50 p-4 shadow-xl dark:border-ledger-700 dark:bg-ledger-900"
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 id="move-modal-title" className="font-display text-base text-ink-900 dark:text-parchment-100">
            Move item to…
          </h2>
          <button onClick={onClose} aria-label="Close dialog" className="text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100">
            <X size={18} />
          </button>
        </div>
        <div className="flex flex-col gap-1.5">
          {options
            .filter((opt) => opt.type !== currentType)
            .map((opt) => (
              <button
                key={opt.type}
                onClick={() => onMove(opt.type)}
                className="rounded-md border border-parchment-300 px-3 py-2 text-left transition hover:border-brass-500 dark:border-ledger-700"
              >
                <p className="text-sm font-medium text-ink-900 dark:text-parchment-100">{opt.label}</p>
                <p className="text-xs text-sage-500">{opt.hint}</p>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
