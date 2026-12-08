// Rahifah

"use client";

import { useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import { COLORS } from "./theme";
// jen added an import to rahifah's file for a button needed to save outfits to the calendar
import SaveOutfitButton from "@/components/calendar/SaveOutfitButton";

interface WardrobeSection {
    id: string;
    label: string;
}

export type ClothingIds = Record<string, string[]>;

const SECTIONS: WardrobeSection[] = [
    { id: "accessory", label: "ACCESSORIES" },
    { id: "top", label: "TOPS" },
    { id: "bottom", label: "BOTTOMS" },
    { id: "shoes", label: "SHOES" },
];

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
and I did it because next/image's fill needs its parent to be positioned */
const ImageFrame = styled.figure`
  position: relative;
  width: 160px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    object-fit: contain;
  }
`;

const EmptyMessage = styled.p`
  font-size: 0.8rem;
  color: ${COLORS.gray};
  text-align: center;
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

interface WardrobeCabinetProps {
    items: ClothingIds;
}

export default function WardrobeCabinet({ items }: WardrobeCabinetProps) {
    const [indices, setIndices] = useState<number[]>(SECTIONS.map(() => 0));

    const handleNavigate = (sectionIndex: number, direction: "left" | "right") => {
        const total = items[SECTIONS[sectionIndex].id].length;

        if (total === 0) {
            return;
        }

        setIndices((prevIndices) => {
            const nextIndices = [...prevIndices];
            const step = direction === "left" ? -1 : 1;

            nextIndices[sectionIndex] = (nextIndices[sectionIndex] + step + total) % total;

            return nextIndices;
        });
    };

    const handleRandomize = () => {
        setIndices(
            SECTIONS.map((section) => {
                const total = items[section.id].length;
                return total === 0 ? 0 : Math.floor(Math.random() * total);
            })
        );
    };

    // jen's idea, updated to the database version: turns the picture showing in each section into a
    // clothing item for saving to the calendar. Sections with no uploads are skipped.
    // The image is our own /api/clothes/<id> route, so saved outfits stay small.
    const currentItems = SECTIONS.flatMap((section, sectionIdx) => {
        const id = items[section.id][indices[sectionIdx]];

        if (!id) {
            return [];
        }

        return [
            {
                id,
                name: `${section.id} ${indices[sectionIdx] + 1}`,
                category: section.id,
                description: "",
                image: `/api/clothes/${id}`,
            },
        ];
    });

    return (
        <CabinetContainer>
            {SECTIONS.map((section, sectionIdx) => {
                const sectionItems = items[section.id];
                const currentId = sectionItems[indices[sectionIdx]];
                const isEmpty = sectionItems.length === 0;
/* This is aria-label on the wardrobe sections and arrow buttons,
and I did it because the text labels are gone, so screen readers need to know what each section is */
                return (
                    <WardrobeSlot key={section.id} aria-label={section.label}>
                        <ArrowButton
                            type="button"
                            onClick={() => handleNavigate(sectionIdx, "left")}
                            disabled={isEmpty}
                            aria-label={`Previous ${section.label}`}
                        >
                            &lt;
                        </ArrowButton>
                        <ImageFrame>
                            {currentId ? (
                                <Image
                                    src={`/api/clothes/${currentId}`}
                                    alt={`${section.label} item ${indices[sectionIdx] + 1} of ${sectionItems.length}`}
                                    fill
                                    sizes="160px"
                                    unoptimized
                                />
                                ) : (
                                <EmptyMessage>No {section.label.toLowerCase()} uploaded yet</EmptyMessage>
                        )}
                    </ImageFrame>

                <ArrowButton
                    type="button"
                    onClick={() => handleNavigate(sectionIdx, "right")}
                    disabled={isEmpty}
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

            {currentItems.length > 0 && <SaveOutfitButton items={currentItems} />}
        </CabinetContainer>
    );
}