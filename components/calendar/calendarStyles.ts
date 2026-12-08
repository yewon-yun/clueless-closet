/*
 * shared styles for the calendar components so the calendar matches the rest of wardrobe
 * defined once here so every calendar component looks the same -jen
 */

import { css } from "styled-components";
import { COLORS } from "@/components/theme";

// like the NavBar: white box, black border
export const cardStyles = css`
    background-color: ${COLORS.white};
    border: 4px solid ${COLORS.black};
    box-shadow: 6px 6px 0px ${COLORS.deepPink};
    border-radius: 12px;
`;

// button like the wardrobe's match button
export const buttonStyles = css`
    padding: 0.5rem 1rem;
    font-size: 0.95rem;
    font-weight: bold;
    color: ${COLORS.white};
    background-color: ${COLORS.pink};
    border: 3px solid ${COLORS.black};
    box-shadow: 3px 3px 0px ${COLORS.black};
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;
    &:hover {
        background-color: ${COLORS.deepPink};
    }
    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
<<<<<<< HEAD
`;
=======
`;
>>>>>>> origin/main
