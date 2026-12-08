/*
 * weekly calendar types. the calendar has the 7 days of the week only, with no dates -jen
 */

export const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export type WeekDay = (typeof WEEK_DAYS)[number];

// which saved outfit (by id) is planned for each day; null means nothing is planned yet.
<<<<<<< HEAD
export type WeekPlan = Record<WeekDay, string | null>;
=======
export type WeekPlan = Record<WeekDay, string | null>;
>>>>>>> origin/main
