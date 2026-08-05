import { SearchBar } from "../common/SearchBar";
import { FilterSelect } from "../common/FilterSelect";
import { categories } from "../../data/items";

export interface CommunityFilterState {
  search: string;
  category: string;
}

interface PostFiltersProps {
  filters: CommunityFilterState;
  onChange: (patch: Partial<CommunityFilterState>) => void;
}

export function PostFilters({ filters, onChange }: PostFiltersProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <SearchBar value={filters.search} onChange={(search) => onChange({ search })} placeholder="Search posts and captions…" />
      <FilterSelect
        label="Category"
        value={filters.category}
        onChange={(category) => onChange({ category })}
        options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c, label: c }))]}
      />
    </div>
  );
}
