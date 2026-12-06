/* This is an "as const" assertion on the colors object,
and I did it because it makes the colors read-only so they can't be changed by accident */
export const COLORS = {
    pink: "#db2777",
    deepPink: "#be185d",
    hotPink: "#f472b6",
    lightPink: "#fce7f3",
    softPink: "#fdf2f8",
    black: "#000000",
    white: "#ffffff",
    gray: "#4b5563",
} as const;