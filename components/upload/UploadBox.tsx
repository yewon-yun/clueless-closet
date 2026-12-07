"use client";

import styled from "styled-components";

/* the css for the upload box. mostly follows the layout in other pages */
export const UploadBox = styled.div`
    width: min(90vw, max(30vw, 46vh));
    min-height: 30vh;
    padding: 3vh;
    background-color: white;
    border: 4px solid black;
    border-radius: 2vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2vh;
    text-align: center;

    form {
        display: grid;
        justify-items: center;
        gap: 1.5vh;
        width: 100%;
    }

    input {
        max-width: 100%;
    }

    .upload-fields {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 1vh 2vw;
        width: min(100%, 36vh);
        text-align: left;
    }

    .upload-fields select,
    .upload-fields input {
        width: 100%;
        min-width: 0;
        padding: 0.7vh 1vw;
        font: inherit;
    }

    img {
        max-width: 100%;
        max-height: 30vh;
        object-fit: contain;
    }

    button {
        background-color: #db2777;
        color: white;
        border: 3px solid black;
        box-shadow: 0.5vh 0.5vh 0 black;
        padding: 1.7vh;
        font-size: max(1.1vw, 1.8vh);
        font-weight: bold;
        border-radius: 1.2vh;
        cursor: pointer;
        margin-top: 1vh;
        letter-spacing: 0.12vh;
        transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
    }

    button:hover {
        background-color: #be185d;
    }
`;
