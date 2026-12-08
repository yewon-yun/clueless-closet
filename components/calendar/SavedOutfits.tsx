"use client";

/*
 * SavedOutfits: lists every outfit saved from the wardrobe page, so the user can see
 * what they can plan before choosing one in the form above, and delete ones they no longer want -jen
 */

import styled from "styled-components";
import { COLORS } from "@/components/theme";
<<<<<<< HEAD
import type { Outfit } from "@/types/Outfits";
=======
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main
import OutfitPreview from "./OutfitPreview";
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

const List = styled.ul`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 0.75rem;
    padding: 0;
    list-style: none;
    li {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: 0.75rem;
        background-color: ${COLORS.softPink};
        border: 3px solid ${COLORS.black};
        border-radius: 12px;
    }
    button {
        ${buttonStyles}
        align-self: flex-start;
        font-size: 0.8rem;
        padding: 0.25rem 0.6rem;
    }
`;

export default function SavedOutfits(props: { outfits: Outfit[]; onDelete: (outfitId: string) => void }) {
    return (
        <Section>
            <h2>Saved outfits</h2>
            {props.outfits.length === 0 ? (
                <p>Outfits you save on the Wardrobe page will appear here.</p>
            ) : (
                <List>
                    {props.outfits.map((outfit) => (
                        <li key={outfit.id}>
                            <OutfitPreview outfit={outfit} />
                            {/* deletes right away; the outfit is also cleared from any day it was planned on. */}
                            <button type="button" onClick={() => props.onDelete(outfit.id)}>Delete</button>
                        </li>
                    ))}
                </List>
            )}
        </Section>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
