// Rahifah

import type { Metadata } from "next";
import WardrobeView from "@/components/WardrobeView";
import type { ClothingIds } from "@/components/WardrobeCabinet";
import { getClothesIds } from "@/lib/getClothesIds";

export const metadata: Metadata = {
    title: "Wardrobe",
};

export const dynamic = "force-dynamic";

export default async function WardrobePage() {
    let items: ClothingIds = { accessory: [], top: [], bottom: [], shoes: [] };

// If the database is unreachable (for example MONGO_URI is missing), still show the page with empty slots.
    try {
        const [accessory, top, bottom, shoes] = await Promise.all([
            getClothesIds("accessory"),
            getClothesIds("top"),
            getClothesIds("bottom"),
            getClothesIds("shoes"),
        ]);
        items = { accessory, top, bottom, shoes };
    } catch (error) {
        console.error("Could not load clothing from the database:", error);
    }

    return <WardrobeView items={items} />;
}