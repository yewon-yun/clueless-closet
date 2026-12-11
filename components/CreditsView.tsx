"use client";

import styled from "styled-components";
import { COLORS } from "./theme";

const Main = styled.main`
  width: 100%;
  max-width: 600px;
  background-color: ${COLORS.white};
  border: 4px solid ${COLORS.black};
  box-shadow: 8px 8px 0px ${COLORS.deepPink};
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  h2 {
    font-size: 1.5rem;
    letter-spacing: 1px;
    color: ${COLORS.pink};
  }

  h3 {
    font-size: 1.05rem;
    margin-bottom: 0.4rem;
    color: ${COLORS.deepPink};
  }

  ul {
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  p,
  li {
    font-size: 0.95rem;
    color: ${COLORS.gray};
  }

  a {
    color: ${COLORS.pink};
    font-weight: bold;
  }
`;

export default function CreditsView() {
    return (
        <Main>
            <h2>Credits</h2>

            <section>
                <h3>Team</h3>
                <ul>
                    <li>Rahifah Rahman - Wardrobe page, navigation, footer, credits, and site layout</li>
                    <li>Jennifer Alonzo Moreno - Weekly calendar & save outfits button</li>
                    <li>Yewon Yun - Upload page and MongoDB database</li>
                    <li>Kelly Huang - Closet page</li>
                </ul>
            </section>

            <section>
                <h3>Inspiration</h3>
                <p>
                    Based on Cher&apos;s computerized wardrobe from the 1995 film Clueless,
                    directed by Amy Heckerling (Paramount Pictures). This is a student
                    project and is not affiliated with the film or its studio.
                </p>
            </section>
        </Main>
    );
}