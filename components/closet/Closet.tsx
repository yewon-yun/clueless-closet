"use client";

import { useState } from "react";
import styled from "styled-components";
import { COLORS } from "../theme";
import type { ClothingItem } from "@/types/ClothingItem";
import CategoryFilter from "./CategoryFilter";
import TagFilter from "./TagFilter";
import ClothingCard from "./ClothingCard";


const Section = styled.section`
  width: 100%;
  max-width: 900px;
  background-color: ${COLORS.white};
  border: 4px solid ${COLORS.black};
  box-shadow: 10px 10px 0 ${COLORS.deepPink};
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h2 {
    color: ${COLORS.pink};
    text-align: center;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
`;

export default function Closet({ items }: { items: ClothingItem[] }) {
  const [category, setCategory] = useState("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = [...new Set(items.flatMap((i) => i.tags ?? []))].sort();

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );

  // 1) apply tag filters first (item must have every selected tag)
  const tagMatches = items.filter((i) =>
    selectedTags.every((t) => i.tags?.includes(t))
  );

  // 2) category counts reflect the tag filters, so the numbers match what you'd see
  const counts: Record<string, number> = { all: tagMatches.length };
  for (const item of tagMatches) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }

  // 3) applies the category filter
  const visibleItems =
    category === "all"
      ? tagMatches
      : tagMatches.filter((i) => i.category === category);

  const hasFilters = category !== "all" || selectedTags.length > 0;

  return (
    <Section>
      <h2>My closet</h2>

      <CategoryFilter selected={category} onSelect={setCategory} counts={counts} />
      <TagFilter
        tags={allTags}
        selected={selectedTags}
        onToggle={toggleTag}
        onClear={() => setSelectedTags([])}
      />

      {visibleItems.length === 0 ? (
        <p>
          {hasFilters
            ? "Nothing matches these filters."
            : "No items here yet. Upload a piece to get started."}
        </p>
      ) : (
        <Grid>
          {visibleItems.map((item) => (
            <ClothingCard key={item.id} item={item} />
          ))}
        </Grid>
      )}
    </Section>
  );
}