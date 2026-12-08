// Rahifah

"use client";

import styled from "styled-components";
import WardrobeCabinet, { type ClothingIds } from "./WardrobeCabinet";

const Main = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  h2 {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
`;

interface WardrobeViewProps {
    items: ClothingIds;
}

export default function WardrobeView({ items }: WardrobeViewProps) {
    return (
        <Main>
            <h2>Outfit Matcher</h2>
            <WardrobeCabinet items={items} />
        </Main>
    );
}