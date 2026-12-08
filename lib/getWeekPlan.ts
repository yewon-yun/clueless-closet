/*
 * getWeekPlan: reads which saved outfit is planned for each day of the week -jen
 */

import { getCollection } from "@/db";
import { WEEK_DAYS, type WeekPlan } from "@/types/Calendar";
import { CALENDAR_COLLECTION } from "./outfitCollections";

export default async function getWeekPlan(): Promise<WeekPlan> {
    const calendarCollection = await getCollection(CALENDAR_COLLECTION);
    const data = await calendarCollection.find().toArray();

    // start every day empty, then fill in the days that have an outfit planned.
    const plan = {} as WeekPlan;
    for (const day of WEEK_DAYS) {
        const entry = data.find((d) => d.day === day);
        plan[day] = entry ? entry.outfitId : null;
    }
    return plan;
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
