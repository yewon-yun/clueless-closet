<<<<<<< HEAD
=======
// Rahifah

>>>>>>> origin/main
import { Binary, ObjectId } from "mongodb";
import { getCollection } from "@/db";

/* This is a route handler (GET) with a dynamic [id] segment,
and I did it because the images are stored inside MongoDB,
so the browser needs a URL (/api/clothes/<id>) that sends back the image bytes */

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
        return new Response("Not found", { status: 404 });
    }

    const clothes = await getCollection("clothes");
    const item = await clothes.findOne(
        { _id: new ObjectId(id) },
        { projection: { image: 1, contentType: 1 } }
    );

    if (!item || !(item.image instanceof Binary)) {
        return new Response("Not found", { status: 404 });
    }

    const bytes = new Uint8Array(item.image.buffer.subarray(0, item.image.position));

    return new Response(bytes, {
        headers: {
            "Content-Type": item.contentType || "image/png",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}