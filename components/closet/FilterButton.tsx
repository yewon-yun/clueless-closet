"use client";

import styled from "styled-components";
import { COLORS } from "../theme";

export const FilterButton = styled.button<{ $active: boolean }>`
  background-color: ${(p) => (p.$active ? COLORS.pink : COLORS.white)};
  color: ${(p) => (p.$active ? COLORS.white : COLORS.pink)};
  border: 3px solid ${COLORS.black};
  box-shadow: 3px 3px 0 ${COLORS.black};
  border-radius: 8px;
  padding: 0.4rem 0.9rem;
  font-weight: bold;
  cursor: pointer;

  &:active {
    box-shadow: none;
    transform: translate(3px, 3px);
  }
`;

export const FilterBar = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
`;