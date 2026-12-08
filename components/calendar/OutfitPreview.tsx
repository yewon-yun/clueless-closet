"use client";

/*
 * OutfitPreview: shows one outfit's name and a small picture of each clothing item in it.
 * used both in the week grid and in the saved-outfits list, so outfits look the same everywhere-jen
 */

import Image from "next/image";
import styled from "styled-components";
import { COLORS } from "@/components/theme";
<<<<<<< HEAD
import type { Outfit } from "@/types/Outfits";
=======
import type { Outfit } from "@/types/Outfit";
>>>>>>> origin/main

const Preview = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    h4 {
        font-size: 1rem;
        color: ${COLORS.black};
    }
`;

// thumbnails wrap onto new lines when an outfit has many items.
const Thumbnails = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    padding: 0;
    list-style: none;
    img {
        object-fit: contain;
        background-color: ${COLORS.white};
        border: 2px solid ${COLORS.black};
        border-radius: 8px;
    }
`;

export default function OutfitPreview(props: { outfit: Outfit }) {
    return (
        <Preview>
            <h4>{props.outfit.name}</h4>
            <Thumbnails>
                {props.outfit.items.map((item) => (
                    <li key={item.id}>
                        {/* unoptimized: item images may be uploaded files or data urls, which next.js shouldn't resize. */}
                        <Image src={item.image} alt={item.name} title={item.name} width={56} height={56} unoptimized />
                    </li>
                ))}
            </Thumbnails>
        </Preview>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
