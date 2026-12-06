// Rahifah

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { COLORS } from "./theme";

const NAV_LINKS = [
    { name: "Wardrobe", href: "/wardrobe" },
    { name: "Upload", href: "/upload" },
    { name: "Closet", href: "/closet" },
    { name: "Calendar", href: "/calendar" },
];

const Header = styled.header`
    width: 100%;
    max-width: 600px;
    margin-bottom: 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    h1 {
        background-color: ${COLORS.white};
        border: 4px solid ${COLORS.black};
        box-shadow: 6px 6px 0px ${COLORS.deepPink};
        border-radius: 12px;
        padding: 1rem 2.5rem;
        font-size: 1.8rem;
        letter-spacing: 2px;
        text-align: center;
        color: ${COLORS.pink};
    }

    @media screen and (max-width: 700px) {
        h1 {
            font-size: 1.4rem;
            padding: 0.75rem 1.25rem;
        }
    }
`;

const Nav = styled.nav`
    width: 100%;
    background-color: ${COLORS.lightPink};
    border: 4px solid ${COLORS.deepPink};
    box-shadow: 6px 6px 0px ${COLORS.deepPink};
    border-radius: 12px;
    padding: 0.75rem 1rem;

    ul {
        list-style: none;
        display: flex;
        justify-content: space-around;
        align-items: center;
    }

    @media screen and (max-width: 700px) {
        padding: 0.5rem;
    }
`;

/* This is a transient prop ($isActive) with a generic type on a styled component,
and I did it because the $ keeps the prop for styling only instead of passing it to the HTML,
and the <{ ... }> tells TypeScript what props it accepts */
const StyledLink = styled(Link)<{ $isActive: boolean }>`
    text-decoration: none;
    font-weight: bold;
    font-size: 0.95rem;
    color: ${(props) => (props.$isActive ? COLORS.pink : COLORS.gray)};
    border-bottom: 3px solid
    ${(props) => (props.$isActive ? COLORS.pink : "transparent")};
    padding: 0.4rem 0.8rem;
    border-radius: 6px;
    transition: all 0.2s ease;

    &:hover {
        background-color: ${COLORS.hotPink};
        color: ${COLORS.white};
    }

    @media screen and (max-width: 700px) {
        font-size: 0.8rem;
        padding: 0.3rem 0.4rem;
    }
`;

export default function NavBar() {
    const pathname = usePathname();

    return (
        <Header>
            <h1>CHER&apos;S WARDROBE</h1>

            <Nav aria-label="Main navigation">
                <ul>
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
{/* This is the aria-current="page" attribute,
and I did it because it tells screen readers which link is the current page,
and I learned it from https://a11y-guidelines.orange.com/en/articles/using-aria-current-attribute */}
                            <StyledLink
                                href={link.href}
                                $isActive={pathname === link.href}
                                aria-current={pathname === link.href ? "page" : undefined}
                            >
                                {link.name}
                            </StyledLink>
                        </li>
                    ))}
                </ul>
            </Nav>
        </Header>
    );
}