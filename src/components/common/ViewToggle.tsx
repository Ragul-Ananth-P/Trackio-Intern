import { LayoutGrid, List } from "lucide-react";

interface ViewToggleProps {
  view: "grid" | "list";
  onChange: (view: "grid" | "list") => void;
}

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div className="flex rounded-md border border-parchment-300 dark:border-ledger-700" role="group" aria-label="Toggle layout">
      <button
        onClick={() => onChange("grid")}
        aria-pressed={view === "grid"}
        aria-label="Grid view"
        className={`flex items-center justify-center rounded-l-md px-2.5 py-2 ${
          view === "grid" ? "bg-brass-500 text-ledger-950" : "text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100"
        }`}
      >
        <LayoutGrid size={15} />
      </button>
      <button
        onClick={() => onChange("list")}
        aria-pressed={view === "list"}
        aria-label="List view"
        className={`flex items-center justify-center rounded-r-md px-2.5 py-2 ${
          view === "list" ? "bg-brass-500 text-ledger-950" : "text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100"
        }`}
      >
        <List size={15} />
      </button>
    </div>
  );
}
