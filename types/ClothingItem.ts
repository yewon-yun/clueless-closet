/*
 * a single clothing item, shared by the closet, wardrobe, upload and outfit code.
 */

export type ClothingItem = {
  id: string;
  name: string;
  category: string; // "top" | "bottom" | "shoes" | "accessory" (see components/categories.ts)
  description: string;
  image: string;
  tags?: string[]; // lowercase, no "#"
};