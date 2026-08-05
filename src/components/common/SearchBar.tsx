import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search…" }: SearchBarProps) {
  return (
    <div className="relative flex-1">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sage-500" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-md border border-parchment-300 bg-parchment-50 py-2 pl-9 pr-9 text-sm text-ink-900 placeholder:text-sage-500 focus:border-brass-500 dark:border-ledger-700 dark:bg-ledger-900 dark:text-parchment-100"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
