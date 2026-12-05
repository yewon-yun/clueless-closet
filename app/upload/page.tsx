import { getCollection } from "@/db";

/*the function called by uploading photos on the form */
async function uploadPhoto(formData: FormData) {
    "use server";

    const photo = formData.get("photo");
    if (photo instanceof File && photo.size > 0) {
        const clothes = await getCollection("clothes");
        await clothes.insertOne({ filename: photo.name });
    }
}

export default function Upload() {
    return (
        <main>
        <h1>Upload clothing</h1>
        <form action={uploadPhoto}>
            <label htmlFor="photo">Clothing photo</label>
            <input id="photo" name="photo" type="file" accept="image/*" />
            <button type="submit">Submit</button>
        </form>
        </main>
    );
}
