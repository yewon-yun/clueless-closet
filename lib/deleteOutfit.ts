"use server";

/*
 * deleteOutfit: permanently removes a saved outfit, and clears it from any day of the week it
 * was planned on, so the calendar never points to an outfit that no longer exists -jen
 */

import { ObjectId } from "mongodb";
import { getCollection } from "@/db";
import { CALENDAR_COLLECTION, OUTFITS_COLLECTION } from "./outfitCollections";

export default async function deleteOutfit(outfitId: string): Promise<void> {
    // checked on the server too, since anything can call a server function.
    if (!ObjectId.isValid(outfitId)) {
        throw new Error("Not a valid outfit");
    }

    const outfitsCollection = await getCollection(OUTFITS_COLLECTION);
    const res = await outfitsCollection.deleteOne({ _id: new ObjectId(outfitId) });
    if (!res.acknowledged) {
        throw new Error("Deleting the outfit failed");
    }

    // remove every day that had this outfit planned.
    const calendarCollection = await getCollection(CALENDAR_COLLECTION);
    await calendarCollection.deleteMany({ outfitId: outfitId });
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
