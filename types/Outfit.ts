/*
 * outfit type, shared by the wardrobe page and the calendar page.-jen
 */

import type { ClothingItem } from "@/components/Closet";

// a saved outfit as the calendar page receives it. `id` is the mongodb _id as a string.
export interface Outfit {
    id: string;
    name: string;
    items: ClothingItem[];
}
