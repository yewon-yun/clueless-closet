import type { Metadata } from "next";
import { Geist } from "next/font/google";
import StyledComponentsRegistry from "@/components/StyledComponentsRegistry";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
    subsets: ["latin"],
});

// Child | Parent format: a page exporting title "Wardrobe" renders
// as "Wardrobe | Cher's Virtual Closet".
export const metadata: Metadata = {
    title: {
        default: "Cher's Virtual Closet",
        template: "%s | Cher's Virtual Closet",
    },
    description: "Interactive Clueless Wardrobe Outfit Matcher",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={geistSans.className}>
        <body>
        <StyledComponentsRegistry>
            <NavBar />
            {children}
            <Footer />
        </StyledComponentsRegistry>
        </body>
        </html>
    );
}