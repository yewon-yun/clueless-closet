import { getCollection } from "@/db";
import type { ClothingItem } from "@/types/ClothingItem";

export default async function getClosetItems(): Promise<ClothingItem[]> {
    const clothes = await getCollection("clothes"); // must match the name in uploadPhoto

    // each image is fetched separately by the image route
    const docs = await clothes
        .find({}, { projection: { photo: 0, image: 0, data: 0 } })
        .sort({ _id: -1 })
        .toArray();

    return docs.map((d) => {
        const id = d._id.toHexString();
        return {
    id,
    name: d.name ?? `${d.category} item`,
    category: d.category,
    description: d.description ?? "",
    image: `/api/clothes/${id}`,
    tags: d.tags ?? [],
};
    });
}