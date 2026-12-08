"use client";

/*
 * PlanOutfitForm: the section at the top of the calendar page where the user picks one of their
 * saved outfits and a day of the week, then adds it to the calendar-jen
 */

import React, { useState } from "react";
import styled from "styled-components";
import { COLORS } from "@/components/theme";
<<<<<<< HEAD
import type { Outfit } from "@/types/Outfits";
=======
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main
import { WEEK_DAYS, type WeekDay } from "@/types/Calendar";
import { buttonStyles, cardStyles } from "./calendarStyles";

const Section = styled.section`
    ${cardStyles}
    padding: 1rem;
    h2 {
        font-size: 1.25rem;
        margin-bottom: 0.75rem;
        color: ${COLORS.pink};
    }
    p {
        color: ${COLORS.gray};
    }
`;

// the two dropdowns and the button sit in one row, and stack on narrow screens.
const Form = styled.form`
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 0.75rem;
    label {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        font-weight: bold;
        color: ${COLORS.black};
    }
    select {
        min-width: 180px;
        padding: 0.5rem;
        font-size: 0.95rem;
        font-family: inherit;
        border: 2px solid ${COLORS.black};
        border-radius: 8px;
        background-color: ${COLORS.softPink};
    }
    button {
        ${buttonStyles}
    }
`;

export default function PlanOutfitForm(props: { outfits: Outfit[]; onAdd: (day: WeekDay, outfitId: string) => void }) {
    // both dropdowns are controlled by state, like the forms from discussion.
    const [outfitId, setOutfitId] = useState("");
    const [day, setDay] = useState<WeekDay>("Monday");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!outfitId) {
            return;
        }
        props.onAdd(day, outfitId);
    }

    // until someone saves an outfit from the wardrobe page there is nothing to plan.
    if (props.outfits.length === 0) {
        return (
            <Section>
                <h2>Plan your week</h2>
                <p>No saved outfits yet. Create an outfit on the Wardrobe page and save it to plan it here.</p>
            </Section>
        );
    }

    return (
        <Section>
            <h2>Plan your week</h2>
            <Form onSubmit={handleSubmit}>
                <label>
                    Outfit
                    <select value={outfitId} onChange={(e) => setOutfitId(e.target.value)}>
                        <option value="">Choose a saved outfit</option>
                        {props.outfits.map((outfit) => (
                            <option key={outfit.id} value={outfit.id}>{outfit.name}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Day
                    {/* the value is always one of WEEK_DAYS, so it is safe to treat it as a WeekDay. */}
                    <select value={day} onChange={(e) => setDay(e.target.value as WeekDay)}>
                        {WEEK_DAYS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </label>
                <button type="submit" disabled={outfitId === ""}>Add to calendar</button>
            </Form>
        </Section>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
