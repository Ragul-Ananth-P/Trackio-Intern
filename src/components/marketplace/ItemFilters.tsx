import { SearchBar } from "../common/SearchBar";
import { FilterSelect } from "../common/FilterSelect";
import { ViewToggle } from "../common/ViewToggle";
import { categories, conditions } from "../../data/items";

export interface MarketplaceFilterState {
  search: string;
  category: string;
  condition: string;
  sort: string;
  view: "grid" | "list";
}

interface ItemFiltersProps {
  filters: MarketplaceFilterState;
  onChange: (patch: Partial<MarketplaceFilterState>) => void;
}

export function ItemFilters({ filters, onChange }: ItemFiltersProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <SearchBar value={filters.search} onChange={(search) => onChange({ search })} placeholder="Search listings by title…" />
      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          label="Category"
          value={filters.category}
          onChange={(category) => onChange({ category })}
          options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c, label: c }))]}
        />
        <FilterSelect
          label="Condition"
          value={filters.condition}
          onChange={(condition) => onChange({ condition })}
          options={[{ value: "all", label: "Any condition" }, ...conditions.map((c) => ({ value: c, label: c }))]}
        />
        <FilterSelect
          label="Sort"
          value={filters.sort}
          onChange={(sort) => onChange({ sort })}
          options={[
            { value: "newest", label: "Newest" },
            { value: "price-asc", label: "Price: low to high" },
            { value: "price-desc", label: "Price: high to low" },
          ]}
        />
        <ViewToggle view={filters.view} onChange={(view) => onChange({ view })} />
      </div>
    </div>
  );
}
