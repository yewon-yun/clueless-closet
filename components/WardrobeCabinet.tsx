// Rahifah

"use client";

import { useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import { COLORS } from "./theme";

interface WardrobeSection {
    id: string;
    label: string;
    prefix: string;
}

const SECTIONS: WardrobeSection[] = [
    { id: "accessory", label: "ACCESSORIES", prefix: "accessory" },
    { id: "top", label: "TOPS", prefix: "top" },
    { id: "bottom", label: "BOTTOMS", prefix: "bottom" },
    { id: "shoes", label: "SHOES", prefix: "shoes" },
];

const ITEMS_PER_SECTION = 5;

const CabinetContainer = styled.section`
  width: 100%;
  max-width: 480px;
  background-color: ${COLORS.white};
  border: 4px solid ${COLORS.black};
  box-shadow: 10px 10px 0px ${COLORS.deepPink};
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const WardrobeSlot = styled.article`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  justify-items: center;
  column-gap: 0.5rem;
`;

const ArrowButton = styled.button`
  background-color: ${COLORS.hotPink};
  border: 2px solid ${COLORS.black};
  box-shadow: 2px 2px 0px ${COLORS.black};
  color: ${COLORS.white};
  font-size: 1.25rem;
  font-weight: bold;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${COLORS.pink};
  }

  &:active {
    box-shadow: 0px 0px 0px ${COLORS.black};
    transform: translate(2px, 2px);
  }
`;

const ImageFrame = styled.figure`
  position: relative;
  width: 160px;
  height: 120px;

  img {
    object-fit: contain;
  }
`;

const MatchButton = styled.button`
  background-color: ${COLORS.pink};
  color: ${COLORS.white};
  border: 3px solid ${COLORS.black};
  box-shadow: 4px 4px 0px ${COLORS.black};
  padding: 0.85rem;
  font-size: 0.95rem;
  font-weight: bold;
  border-radius: 10px;
  cursor: pointer;
  margin-top: 0.5rem;
  letter-spacing: 1px;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${COLORS.deepPink};
  }

  &:active {
    box-shadow: 0px 0px 0px ${COLORS.black};
    transform: translate(4px, 4px);
  }
`;

export default function WardrobeCabinet() {
    const [indices, setIndices] = useState<number[]>(SECTIONS.map(() => 0));

    const handleNavigate = (sectionIndex: number, direction: "left" | "right") => {
        setIndices((prevIndices) => {
            const nextIndices = [...prevIndices];
            const step = direction === "left" ? -1 : 1;

            nextIndices[sectionIndex] =
                (nextIndices[sectionIndex] + step + ITEMS_PER_SECTION) % ITEMS_PER_SECTION;

            return nextIndices;
        });
    };

    const handleRandomize = () => {
        setIndices(SECTIONS.map(() => Math.floor(Math.random() * ITEMS_PER_SECTION)));
    };

    return (
        <CabinetContainer>
            {SECTIONS.map((section, sectionIdx) => {
                const currentItemNumber = indices[sectionIdx] + 1;
                const imagePath = `/images/${section.prefix}/${section.prefix}${currentItemNumber}.png`;

                return (
                    <WardrobeSlot key={section.id} aria-label={section.label}>
                        <ArrowButton
                            type="button"
                            onClick={() => handleNavigate(sectionIdx, "left")}
                            aria-label={`Previous ${section.label}`}
                        >
                            &lt;
                        </ArrowButton>

                        <ImageFrame>
                            <Image
                                src={imagePath}
                                alt={`${section.label} item ${currentItemNumber}`}
                                fill
                                sizes="160px"
                            />
                        </ImageFrame>

                        <ArrowButton
                            type="button"
                            onClick={() => handleNavigate(sectionIdx, "right")}
                            aria-label={`Next ${section.label}`}
                        >
                            &gt;
                        </ArrowButton>
                    </WardrobeSlot>
                );
            })}

            <MatchButton type="button" onClick={handleRandomize}>
                &quot;AS IF!&quot; &bull; MATCH OUTFIT
            </MatchButton>
        </CabinetContainer>
    );
}