import type { Metadata } from "next";
import Closet from "@/components/Closet";

export const metadata: Metadata = {
    title: "Closet",
};

export default function ClosetPage() {
    return <Closet items={[]} />;
}