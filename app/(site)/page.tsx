import SectionRenderer from "@/components/SectionRenderer";
import { getHomePage } from "@/lib/sanity";

export default async function Home() {
  const data = await getHomePage();

  if (!data || !data.sections) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Welcome to LuxeMarket</h1>
        <p className="mt-4">Please add some sections in Sanity Studio to see content here.</p>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <SectionRenderer sections={data.sections} />
    </div>
  );
}
