/*
 * calendar page (/calendar): the weekly wardrobe calendar.
 * loads the saved outfits and this week's plan from mongodb on the server, then hands them
 * to the WeeklyCalendar component, where the user plans an outfit for each day of the week -jen
 */

import WeeklyCalendar from "@/components/calendar/WeeklyCalendar";
import getSavedOutfits from "@/lib/getSavedOutfits";
import getWeekPlan from "@/lib/getWeekPlan";

// read the database on every visit, so newly saved outfits and plans always show (ssr, lec-13).
export const dynamic = "force-dynamic";

export default async function CalendarPage() {
    const outfits = await getSavedOutfits();
    const plan = await getWeekPlan();

    return <WeeklyCalendar outfits={outfits} initialPlan={plan} />;
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
