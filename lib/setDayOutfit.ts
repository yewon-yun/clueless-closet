"use server";

/*
 * setDayOutfit: plans a saved outfit for one day of the week, or clears that day.
 * passing null as outfitId removes whatever was planned for the day -jen
 */

import { ObjectId } from "mongodb";
import { getCollection } from "@/db";
import { WEEK_DAYS, type WeekDay } from "@/types/Calendar";
import { CALENDAR_COLLECTION, OUTFITS_COLLECTION } from "./outfitCollections";

export default async function setDayOutfit(day: WeekDay, outfitId: string | null): Promise<void> {
    // only the 7 days of the week are allowed.
    if (!WEEK_DAYS.includes(day)) {
        throw new Error("Not a day of the week");
    }

    const calendarCollection = await getCollection(CALENDAR_COLLECTION);

    // clearing a day deletes its calendar entry.
    if (outfitId === null) {
        await calendarCollection.deleteOne({ day: day });
        return;
    }

    // make sure the outfit really exists before planning it.
    if (!ObjectId.isValid(outfitId)) {
        throw new Error("Not a valid outfit");
    }
    const outfitsCollection = await getCollection(OUTFITS_COLLECTION);
    const outfit = await outfitsCollection.findOne({ _id: new ObjectId(outfitId) });
    if (!outfit) {
        throw new Error("That outfit no longer exists");
    }

    // each day holds one outfit: update the day's entry, or create it if the day was empty
    await calendarCollection.updateOne(
        { day: day },
        { $set: { day: day, outfitId: outfitId } },
        { upsert: true },
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
