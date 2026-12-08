"use client";

/*
 * WeekGrid: the calendar itself, one card for each of the 7 days (no dates, just the days of the week cuz it's simpler)
 * each card shows the outfit planned for that day, or says nothing is planned, with a button to clear it -jen
 */

import styled from "styled-components";
import { COLORS } from "@/components/theme";
<<<<<<< HEAD
import type { Outfit } from "@/types/Outfits";
=======
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main
import { WEEK_DAYS, type WeekDay, type WeekPlan } from "@/types/Calendar";
import OutfitPreview from "./OutfitPreview";
import { buttonStyles } from "./calendarStyles";

// 7 columns on wide screens; fewer per row on smaller screens so cards never get too narrow.
const Grid = styled.section`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
`;

const DayCard = styled.article`
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    min-height: 180px;
    padding: 0.75rem;
    background-color: ${COLORS.softPink};
    border: 3px solid ${COLORS.black};
    box-shadow: 4px 4px 0px ${COLORS.deepPink};
    border-radius: 12px;
    h3 {
        font-size: 1.05rem;
        padding-bottom: 0.4rem;
        border-bottom: 2px dashed ${COLORS.hotPink};
        color: ${COLORS.pink};
    }
    p {
        color: ${COLORS.gray};
        font-size: 0.875rem;
    }
    button {
        ${buttonStyles}
        margin-top: auto;
        align-self: flex-start;
        font-size: 0.8rem;
        padding: 0.25rem 0.6rem;
    }
`;

export default function WeekGrid(props: { plan: WeekPlan; outfits: Outfit[]; onClear: (day: WeekDay) => void }) {
    return (
        <Grid>
            {WEEK_DAYS.map((day) => {
                const outfitId = props.plan[day];
                // look up the planned outfit's details from the list of saved outfits.
                const outfit = props.outfits.find((o) => o.id === outfitId);

                return (
                    <DayCard key={day}>
                        <h3>{day}</h3>
                        {outfit && <OutfitPreview outfit={outfit} />}
                        {!outfitId && <p>No outfit planned</p>}
                        {/* an id with no matching outfit means it was deleted after being planned. */}
                        {outfitId && !outfit && <p>This outfit was deleted</p>}
                        {outfitId && <button type="button" onClick={() => props.onClear(day)}>Remove</button>}
                    </DayCard>
                );
            })}
        </Grid>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
