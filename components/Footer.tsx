// Rahifah

"use client";

import Link from "next/link";
import styled from "styled-components";
import { COLORS } from "./theme";

const FooterBox = styled.footer`
  margin-top: 1.5rem;
  background-color: ${COLORS.white};
  border: 3px solid ${COLORS.black};
  box-shadow: 4px 4px 0px ${COLORS.deepPink};
  border-radius: 10px;
  padding: 0.6rem 1.2rem;
  font-size: 0.85rem;
  text-align: center;

  a {
    color: ${COLORS.pink};
    font-weight: bold;
  }
`;

export default function Footer() {
    return (
        <FooterBox>
            <p>
                &copy; 2026 Cher&apos;s Virtual Closet &bull;{" "}
                <Link href="/credits">Credits</Link>
            </p>
        </FooterBox>
    );
}