import { getPage } from "@/lib/sanity";
import SectionRenderer from "@/components/SectionRenderer";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function GenericPage({ params }: PageProps) {
    const { slug } = await params;
    const data = await getPage(slug);

    if (!data) {
        notFound();
    }

    return (
        <div className="generic-page-wrapper">
            {data.sections && <SectionRenderer sections={data.sections} />}
        </div>
    );
}
