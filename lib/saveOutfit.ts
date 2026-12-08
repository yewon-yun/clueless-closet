"use server";

/*
 * saveOutfit: stores a new outfit so it shows up on the calendar page.
 * the wardrobe page's "save outfit" button calls this with a name and the closet items in the outfit.
 * each item is a ClothingItem, the same type the closet uses -jen
 */

import { getCollection } from "@/db";
<<<<<<< HEAD
import type { ClothingItem } from "@/types/ClothingItem";
import type { Outfit } from "@/types/Outfits";
=======
import type { ClothingItem } from "@/components/Closet";
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main
import { OUTFITS_COLLECTION } from "./outfitCollections";

export default async function saveOutfit(name: string, items: ClothingItem[]): Promise<Outfit> {
    // checked on the server too, since anything can call a server function.
    const cleanName = name.trim();
    if (!cleanName) {
        throw new Error("An outfit needs a name");
    }
    if (items.length === 0) {
        throw new Error("An outfit needs at least one item");
    }

    const outfitsCollection = await getCollection(OUTFITS_COLLECTION);
    const newOutfit = { name: cleanName, items: items, createdAt: new Date() };
    const res = await outfitsCollection.insertOne({ ...newOutfit });
    if (!res.acknowledged) {
        throw new Error("Saving the outfit failed");
    }

    // return it in the same shape the calendar page uses.
    return { id: res.insertedId.toHexString(), name: cleanName, items: items };
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
