import Closet from "@/components/closet/Closet";
import getClosetItems from "@/lib/getClosetItem";

export const dynamic = "force-dynamic";


export default async function ClosetPage() {
    const items = await getClosetItems();
    return <Closet items={items} />;
}