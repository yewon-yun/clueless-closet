// Rahifah

"use client";

import { useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import { COLORS } from "./theme";
// jen added an import to rahifah's file for a button needed to save outfits to the calendar
import SaveOutfitButton from "./calendar/SaveOutfitButton";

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

/* This is CSS Grid (display: grid),
and I did it because it puts the arrow, image, and arrow in a row without needing a <div> */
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

/* This is position: relative on the image frame,
and I did it because next/image's fill needs its parent to be positioned,
and I learned it from https://nextjs.org/docs/app/api-reference/components/image */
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

    // jen added this to rahifah's file so the outfit on screen can be saved to the calendar.
    // it turns the current picture in each section into a clothing item, using the same image paths shown above.
    const currentItems = SECTIONS.map((section, sectionIdx) => {
        const itemNumber = indices[sectionIdx] + 1;
        return {
            id: `${section.prefix}${itemNumber}`,
            name: `${section.id} ${itemNumber}`,
            category: section.id,
            description: "",
            image: `/images/${section.prefix}/${section.prefix}${itemNumber}.png`,
        };
    });

    return (
        <CabinetContainer>
            {SECTIONS.map((section, sectionIdx) => {
                const currentItemNumber = indices[sectionIdx] + 1;
                const imagePath = `/images/${section.prefix}/${section.prefix}${currentItemNumber}.png`;
/* This is aria-label on the wardrobe sections and arrow buttons,
and I did it because the text labels are gone, so screen readers need to know what each section is,
and I learned it from https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Attributes */
                return (
                    <WardrobeSlot key={section.id} aria-label={section.label}>
                        <ArrowButton
                            type="button"
                            onClick={() => handleNavigate(sectionIdx, "left")}
                            aria-label={`Previous ${section.label}`}
                        >
                            &lt;
                        </ArrowButton>
{/* This is the next/image component with the fill and sizes props,
and I did it because it optimizes the image, fill fits it to the frame, and sizes says how wide it shows,
and I learned it from https://nextjs.org/docs/app/api-reference/components/image */}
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

            {/* jen added the save outfit button to rahifah's file so users can save this outfit to the calendar */}
            <SaveOutfitButton items={currentItems} />
        </CabinetContainer>
    );
}