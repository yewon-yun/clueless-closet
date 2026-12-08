"use client";


import { FilterBar, FilterButton } from "./FilterButton";


export default function TagFilter({
  tags,
  selected,
  onToggle,
  onClear,
}: {
  tags: string[];
  selected: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}) {
  if (tags.length === 0) return null;

  return (
    <FilterBar aria-label="Filter by tag">
      {tags.map((tag) => (
        <FilterButton
          key={tag}
          type="button"
          $active={selected.includes(tag)}
          aria-pressed={selected.includes(tag)}
          onClick={() => onToggle(tag)}
        >
          #{tag}
        </FilterButton>
      ))}
      {selected.length > 0 && (
        <FilterButton type="button" $active={false} onClick={onClear}>
          Clear tags
        </FilterButton>
      )}
    </FilterBar>
  );
}