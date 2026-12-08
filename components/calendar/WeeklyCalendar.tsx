"use client";

/*
 * WeeklyCalendar: puts the calendar page together. it keeps the saved outfits and the week plan
 * in state, saves changes to the database through setDayOutfit and deleteOutfit, and passes data
 * down to the form, the week grid and the saved-outfits list -jen
 */

import { useState } from "react";
import styled from "styled-components";
import { COLORS } from "@/components/theme";
import setDayOutfit from "@/lib/setDayOutfit";
import deleteOutfit from "@/lib/deleteOutfit";
<<<<<<< HEAD
import type { Outfit } from "@/types/Outfits";
=======
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main
import { WEEK_DAYS, type WeekDay, type WeekPlan } from "@/types/Calendar";
import PlanOutfitForm from "./PlanOutfitForm";
import WeekGrid from "./WeekGrid";
import SavedOutfits from "./SavedOutfits";
import { cardStyles } from "./calendarStyles";

// sits on the site's plaid background, centered under the NavBar.
const Page = styled.main`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    max-width: 1100px;
    h1 {
        ${cardStyles}
        align-self: center;
        padding: 0.75rem 1.5rem;
        font-size: 1.5rem;
        text-align: center;
        color: ${COLORS.pink};
    }
`;

// errors use the darkest pink, in bold, on a white card.
const ErrorMessage = styled.p`
    padding: 0.6rem;
    font-weight: bold;
    color: ${COLORS.deepPink};
    background-color: ${COLORS.white};
    border: 3px solid ${COLORS.deepPink};
    border-radius: 8px;
`;

export default function WeeklyCalendar(props: { outfits: Outfit[]; initialPlan: WeekPlan }) {
    // outfits and the plan start with what the server loaded, then update as the user makes changes.
    const [outfits, setOutfits] = useState(props.outfits);
    const [plan, setPlan] = useState(props.initialPlan);
    const [error, setError] = useState("");

    // saves the change first, and only updates the screen once the database confirms it.
    function updateDay(day: WeekDay, outfitId: string | null) {
        setError("");
        setDayOutfit(day, outfitId)
            .then(() => setPlan((current) => ({ ...current, [day]: outfitId })))
            .catch((err) => {
                console.error(err);
                setError("The calendar could not be updated. Please try again.");
            });
    }

    // deletes the outfit from the database, then removes it from the list and from every day it was planned on.
    function removeOutfit(outfitId: string) {
        setError("");
        deleteOutfit(outfitId)
            .then(() => {
                setOutfits((current) => current.filter((o) => o.id !== outfitId));
                setPlan((current) => {
                    const next = { ...current };
                    for (const day of WEEK_DAYS) {
                        if (next[day] === outfitId) {
                            next[day] = null;
                        }
                    }
                    return next;
                });
            })
            .catch((err) => {
                console.error(err);
                setError("The outfit could not be deleted. Please try again.");
            });
    }

    return (
        <Page>
            <h1>Weekly Wardrobe Calendar</h1>
            <PlanOutfitForm outfits={outfits} onAdd={updateDay} />
            {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
            <WeekGrid plan={plan} outfits={outfits} onClear={(day) => updateDay(day, null)} />
            <SavedOutfits outfits={outfits} onDelete={removeOutfit} />
        </Page>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
