export const CATEGORIES = [
    { value: "top", label: "Tops" },
    { value: "bottom", label: "Bottoms" },
    { value: "shoes", label: "Shoes" },
    { value: "accessory", label: "Accessories" },
] as const;

export type CategoryValue = (typeof CATEGORIES)[number]["value"];