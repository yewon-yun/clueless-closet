// Rahifah

"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import { COLORS } from "./theme";

/* This is a corner button that toggles the background (useState + a class on <body>),
the site background should switch between plaid and plain when the button is clicked, on every page */
const CornerButton = styled.button`
  position: fixed;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 10;
  background-color: ${COLORS.pink};
  color: ${COLORS.white};
  border: 3px solid ${COLORS.black};
  box-shadow: 3px 3px 0px ${COLORS.black};
  padding: 0.5rem 0.9rem;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 1px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${COLORS.deepPink};
  }

  &:active {
    box-shadow: 0px 0px 0px ${COLORS.black};
    transform: translate(3px, 3px);
  }

  @media screen and (max-width: 700px) {
    font-size: 0.65rem;
    padding: 0.4rem 0.6rem;
  }
`;

export default function BackgroundToggle() {
    const [isPlain, setIsPlain] = useState<boolean>(false);

    useEffect(() => {
        document.body.classList.toggle("plain-background", isPlain);
    }, [isPlain]);

    const handleToggle = () => {
        setIsPlain((prev) => !prev);
    };

    return (
        <CornerButton type="button" onClick={handleToggle} aria-pressed={isPlain}>
            {isPlain ? "PLAID BACKGROUND" : "PLAIN BACKGROUND"}
        </CornerButton>
    );
}