"use client";

import { useState } from "react";

export type ClothingItem = {
  id: string; 
  name: string;
  category: string;
  description: string;
  image: string; 
};

// A single item: image + name + description
function ClothingCard({ item }: { item: ClothingItem }) {
  return (
    <article className="closet-card">
      <img src={item.image} alt={item.name} className="closet-card__image" />
      <div className="closet-card__body">
        <h3>{item.name}</h3>
        <p className="closet-card__category">{item.category}</p>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

  // 3. A filter bar
function CategoryFilter({
  categories,
  selected,
  onSelect,
}: {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}) {
  return (
    <nav className="closet-filter" aria-label="Filter by category">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          aria-pressed={cat === selected}
        >
          {cat}
        </button>
      ))}
    </nav>
  );
}

// items are passed in from the wardrobe page, which fetches them from the database
export default function Closet({ items }: { items: ClothingItem[] }) {
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const visibleItems =
    category === "All" ? items : items.filter((i) => i.category === category);

  return (
    <section className="closet">
      <header>
        <h2>My closet</h2>
      </header>

      <CategoryFilter
        categories={categories}
        selected={category}
        onSelect={setCategory}
      />

      {visibleItems.length === 0 ? (
        <p>No items here yet. Upload a piece to get started.</p>
      ) : (
        <div className="closet-grid">
          {visibleItems.map((item) => (
            <ClothingCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}


