"use client";

/*
 * error screen for the calendar page, shown if the outfits or the week plan can't be loaded -jen
 */

import styled from "styled-components";
import { COLORS } from "@/components/theme";
import { buttonStyles, cardStyles } from "@/components/calendar/calendarStyles";

const Message = styled.main`
    ${cardStyles}
    width: 100%;
    max-width: 600px;
    padding: 1.5rem;
    text-align: center;
    h1 {
        font-size: 1.4rem;
        margin-bottom: 0.5rem;
        color: ${COLORS.pink};
    }
    p {
        margin-bottom: 1rem;
        color: ${COLORS.gray};
    }
    button {
        ${buttonStyles}
    }
`;

export default function CalendarError({ retry }: { retry: () => void }) {
    return (
        <Message>
            <h1>The calendar couldn&apos;t load</h1>
            <p>We couldn&apos;t reach the database. Please try again in a moment.</p>
            <button type="button" onClick={() => retry()}>Try again</button>
        </Message>
    );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
