/*
 * getSavedOutfits: reads every saved outfit, newest first, for the calendar page -jen
 */

import { getCollection } from "@/db";
<<<<<<< HEAD
import type { Outfit } from "@/types/Outfits";
=======
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main
import { OUTFITS_COLLECTION } from "./outfitCollections";

export default async function getSavedOutfits(): Promise<Outfit[]> {
    const outfitsCollection = await getCollection(OUTFITS_COLLECTION);
    const data = await outfitsCollection.find().sort({ createdAt: -1 }).toArray();

    // convert mongodb's _id into a plain string id so the outfits can be sent to client components (lowk had to look this up because i wasn't sure how it worked and this worked!)
    return data.map((o) => ({
        id: o._id.toHexString(),
        name: o.name,
        items: o.items,
    }));
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
