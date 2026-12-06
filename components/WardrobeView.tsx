// Rahifah

"use client";

import styled from "styled-components";
import WardrobeCabinet from "./WardrobeCabinet";

const Main = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  /* Visually hidden, still read by screen readers; main must begin with a heading */
  h2 {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
`;

export default function WardrobeView() {
    return (
        <Main>
            <h2>Outfit Matcher</h2>
            <WardrobeCabinet />
        </Main>
    );
}