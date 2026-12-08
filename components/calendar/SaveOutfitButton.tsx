"use client";

/*
 * SaveOutfitButton: lets the user name the outfit shown in the wardrobe and save it,
 * so it appears on the calendar page's saved outfits.
 * shown inside rahifah's WardrobeCabinet, which passes in the items currently on screen -jen
 */

import React, { useState } from "react";
import Link from "next/link";
import styled from "styled-components";
import saveOutfit from "@/lib/saveOutfit";
<<<<<<< HEAD
import type { ClothingItem } from "@/types/ClothingItem";
=======
import type { ClothingItem } from "@/components/Closet";
>>>>>>> origin/main
import { COLORS } from "@/components/theme";
import { buttonStyles } from "./calendarStyles";

// the name field and the button share one row; the message wraps onto its own line below.
const SaveForm = styled.form`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    input {
        flex: 1;
        min-width: 0;
        padding: 0.5rem;
        font-family: inherit;
        border: 2px solid ${COLORS.black};
        border-radius: 8px;
    }
    button {
        ${buttonStyles}
    }
    p {
        width: 100%;
        color: ${COLORS.gray};
    }
    a {
        color: ${COLORS.pink};
        font-weight: bold;
    }
`;

export default function SaveOutfitButton(props: { items: ClothingItem[] }) {
    // the name is controlled by state, like the forms from discussion.
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        // saves whatever outfit is on screen right now, then clears the name for the next one.
        saveOutfit(name, props.items)
            .then(() => {
                setMessage("Outfit saved!");
                setName("");
            })
            .catch((err) => {
                console.error(err);
                setMessage("The outfit could not be saved. Please try again.");
            });
    }

    return (
        <SaveForm onSubmit={handleSubmit}>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name this outfit"
                aria-label="Outfit name"
            />
            <button type="submit" disabled={name.trim() === ""}>Save outfit</button>
            {message && <p>{message} <Link href="/calendar">See it on the calendar</Link></p>}
        </SaveForm>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
