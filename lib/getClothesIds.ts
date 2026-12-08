// Rahifah

import { getCollection } from "@/db";

/* This is a projection (.project) on a find() query, and I did it because the wardrobe only needs each item's id,
   so we don't download every stored image just to list them */
export async function getClothesIds(category: string): Promise<string[]> {
    const clothes = await getCollection("clothes");
    const items = await clothes
        .find({ category })
        .project({ _id: 1 })
        .sort({ _id: 1 })
        .toArray();

    return items.map((item) => item._id.toString());
}