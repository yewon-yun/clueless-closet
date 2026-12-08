"use client";

import styled from "styled-components";
import { COLORS } from "../theme";

import type { ClothingItem } from "@/types/ClothingItem";

export const CATEGORIES = [
    { value: "top", label: "Tops" },
    { value: "bottom", label: "Bottoms" },
    { value: "shoes", label: "Shoes" },
    { value: "accessory", label: "Accessories" },
] as const;

export type CategoryValue = (typeof CATEGORIES)[number]["value"];

const Card = styled.article`
  background-color: ${COLORS.white};
  border: 3px solid ${COLORS.black};
  box-shadow: 4px 4px 0 ${COLORS.deepPink};
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: contain;
    background-color: ${COLORS.softPink};
    border-bottom: 3px solid ${COLORS.black};
  }
`;

const Body = styled.div`
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  h3 {
    color: ${COLORS.deepPink};
    font-size: 1rem;
  }

  p {
    font-size: 0.85rem;
  }
`;

const CategoryLabel = styled.p`
  color: ${COLORS.gray};
  font-size: 0.7rem !important;
  letter-spacing: 1px;
  text-transform: uppercase;
`;

const Tags = styled.p`
  color: ${COLORS.pink};
  font-weight: bold;
`;

export default function ClothingCard({ item }: { item: ClothingItem }) {
  const label =
    CATEGORIES.find((c) => c.value === item.category)?.label ?? item.category;

  return (
    <Card>
      <img src={item.image} alt={item.name} />
      <Body>
        <h3>{item.name}</h3>
        <CategoryLabel>{label}</CategoryLabel>
        {item.description && <p>{item.description}</p>}
        {item.tags && item.tags.length > 0 && (
          <Tags>{item.tags.map((t) => `#${t}`).join(" ")}</Tags>
        )}
      </Body>
    </Card>
  );
}