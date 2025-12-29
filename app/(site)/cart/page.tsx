import { getCartPage } from "@/lib/sanity";
import SectionRenderer from "@/components/SectionRenderer";
import { notFound } from "next/navigation";

export default async function CartPage() {
    const data = await getCartPage();

    if (!data) {
        notFound();
    }

    return (
        <div className="cart-page-wrapper">
            {data.sections && <SectionRenderer sections={data.sections} />}
        </div>
    );
}
