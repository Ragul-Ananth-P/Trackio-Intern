import type { CollectionType } from "../../types";

const tabs: { type: CollectionType; label: string; no: string }[] = [
  { type: "owned", label: "Owned", no: "01" },
  { type: "wishlist", label: "Wishlist", no: "02" },
  { type: "selling", label: "Selling", no: "03" },
];

interface CollectionTabsProps {
  active: CollectionType;
  counts: Record<CollectionType, number>;
  onChange: (type: CollectionType) => void;
}

export function CollectionTabs({ active, counts, onChange }: CollectionTabsProps) {
  return (
    <div className="flex gap-1 border-b border-parchment-300 dark:border-ledger-700" role="tablist" aria-label="Collections">
      {tabs.map((tab) => (
        <button
          key={tab.type}
          role="tab"
          aria-selected={active === tab.type}
          onClick={() => onChange(tab.type)}
          className={`flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm transition-colors ${
            active === tab.type
              ? "border-brass-500 text-ink-900 dark:text-parchment-100"
              : "border-transparent text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100"
          }`}
        >
          <span className="font-mono text-[10px] text-brass-500">{tab.no}</span>
          {tab.label}
          <span className="rounded-full bg-parchment-200 px-1.5 py-0.5 font-mono text-[10px] text-sage-500 dark:bg-ledger-800">
            {counts[tab.type]}
          </span>
        </button>
      ))}
    </div>
  );
}
