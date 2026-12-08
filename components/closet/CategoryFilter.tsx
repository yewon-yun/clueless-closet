"use client";

export const CATEGORIES = [
    { value: "top", label: "Tops" },
    { value: "bottom", label: "Bottoms" },
    { value: "shoes", label: "Shoes" },
    { value: "accessory", label: "Accessories" },
] as const;

export type CategoryValue = (typeof CATEGORIES)[number]["value"];

import { FilterBar, FilterButton } from "./FilterButton";


const FILTERS = [{ value: "all", label: "All" }, ...CATEGORIES];

export default function CategoryFilter({
  selected,
  onSelect,
  counts,
}: {
  selected: string;
  onSelect: (value: string) => void;
  counts: Record<string, number>;
}) {
  return (
    <FilterBar aria-label="Filter by category">
      {FILTERS.map((f) => (
        <FilterButton
          key={f.value}
          type="button"
          $active={f.value === selected}
          aria-pressed={f.value === selected}
          onClick={() => onSelect(f.value)}
        >
          {f.label} ({counts[f.value] ?? 0})
        </FilterButton>
      ))}
    </FilterBar>
  );
}