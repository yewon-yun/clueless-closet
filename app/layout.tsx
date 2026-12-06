// Rahifah

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import StyledComponentsRegistry from "@/components/StyledComponentsRegistry";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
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