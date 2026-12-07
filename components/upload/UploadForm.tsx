"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent } from "react";

/* had to learn more about upload forms, especially URL methods and change event */
/* documents read:
https://react.dev/learn/typescript#typing-usecallback 
https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static
https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static
:D
*/

export default function UploadForm({
    uploadPhoto,
}: {
    uploadPhoto: (formData: FormData) => Promise<string>;
}) {
    const [preview, setPreview] = useState("");
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    /*"provide the type for the event handler at the same time as defining the callback" */
    function showPreview(event: ChangeEvent<HTMLInputElement>) {
        const files = event.currentTarget.files;
        if (files && files.length > 0) {
            setPreview(URL.createObjectURL(files[0]));
        } else {
            setPreview("");
        }
    }

    let previewImage = null;
    if (preview) {
        previewImage = <Image src={preview} alt="Selected clothing" width={300} height={300} />;
    }

    async function saveClothing(formData: FormData) {
        setSaving(true);
        setMessage("");
        try {
            setMessage(await uploadPhoto(formData));
        } catch {
            setMessage("Could not save the clothing. Try again.");
        } finally {
            setPreview("");
            setSaving(false);
        }
    }

    /* disabled={saving} disables the input buton while saving */
    return (
        <form action={saveClothing}>
            <label htmlFor="photo">Clothing photo</label>
            <input id="photo" name="photo" type="file" accept="image/*" required disabled={saving} onChange={showPreview}/> 
            {previewImage}
            <div className="upload-fields">
                <label htmlFor="category">Category</label>
                <select id="category" name="category" required defaultValue="">
                    <option value="" disabled>Choose a category</option>
                    <option value="top">Tops</option>
                    <option value="bottom">Bottoms</option>
                    <option value="shoes">Shoes</option>
                    <option value="accessory">Accessories</option>
                </select>
                <label htmlFor="tags">Tags</label>
                <input id="tags" name="tags" placeholder="#red #forestcore"/>
            </div>
            <button type="submit" disabled={saving}>
                {saving && "Saving…"}
                {!saving && "Submit"}
            </button>
            <p>{message}</p>
        </form>
    );
}
