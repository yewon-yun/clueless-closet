import type { Metadata } from "next";
import CreditsView from "@/components/CreditsView";

export const metadata: Metadata = {
    title: "Credits",
};

export default function CreditsPage() {
    return <CreditsView />;
}