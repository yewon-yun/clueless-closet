import { getCollection } from "@/db";
import { Binary } from "mongodb";
<<<<<<< HEAD
import { UploadBox } from "@/components/upload/components/upload/UploadBox";
import UploadForm from "@/components/upload/components/upload/UploadForm";
=======
import { UploadBox } from "../../components/upload/UploadBox";
import UploadForm from "../../components/upload/UploadForm";
>>>>>>> origin/main

/* https://mongodb.github.io/node-mongodb-native/7.7/classes/BSON.Binary.html#constructor */
async function uploadPhoto(formData: FormData) {
    "use server";

    /*getting data from the form and seeing if it exists and also matches details*/
    const photo = formData.get("photo");
    if (!(photo instanceof File) || !photo.size) {
        return "Choose an image file.";
    }

    const categories = ["top", "bottom", "shoes", "accessory"]
    /* we want the category to be one of the values in this array */
    const category = formData.get("category");
    if (typeof category !=="string" || !categories.includes(category)) {
        return "Choose a clothing category.";
    }

    const input = formData.get("tags");
    let tags: string[] = [];
    if (typeof input === "string") {
        if (input.length > 200) {
            return "Tags must be 200 characters or fewer.";
        }
        /* to remove duplicates and split data based on # or space or comma and remove empty string !*/
        /*... returns it back to aray */
        tags = [...new Set(input.toLowerCase().split(/[\s,#]+/).filter(Boolean))];
    }

    try {
        /* get the collection (db.ts has this method) and actually use mongodb functions to insert photo and tags and category */
        const clothes = await getCollection("clothes");
        await clothes.insertOne({filename: photo.name, contentType: photo.type, image: new Binary(Buffer.from(await photo.arrayBuffer())), category,tags,});
        return "Clothing saved.";
    } catch {
        return "Could not save the clothing. Try again.";
    }
}

export default function Upload() {
    return (
        <main>
            <UploadBox>
                <h1>Upload clothing</h1>
                <UploadForm uploadPhoto={uploadPhoto}/>
            </UploadBox>
        </main>
    );
}