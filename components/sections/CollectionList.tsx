import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface CollectionItem {
    title?: string;
    description?: string;
    image?: any;
    link?: string;
}

interface CollectionListProps {
    heading?: string;
    subheading?: string;
    collections?: CollectionItem[];
    layout?: string;
    columnsDesktop?: number;
    imageRatio?: string;
}

export default function CollectionList({
    heading,
    subheading,
    collections = [],
    layout = 'grid',
    columnsDesktop = 4,
    imageRatio = 'square',
}: CollectionListProps) {
    if (!collections || collections.length === 0) {
        return null;
    }

    const getAspectRatio = () => {
        switch (imageRatio) {
            case 'portrait': return 'aspect-[3/4]';
            case 'landscape': return 'aspect-[4/3]';
            default: return 'aspect-square';
        }
    };

    const gridCols: { [key: number]: string } = {
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-1 md:grid-cols-3',
        4: 'grid-cols-2 md:grid-cols-4',
        5: 'grid-cols-2 md:grid-cols-5',
        6: 'grid-cols-2 md:grid-cols-6',
    };

    return (
        <section className="section collection-list py-16">
            <div className="container mx-auto px-4">
                {(heading || subheading) && (
                    <div className="text-center mb-10">
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                <div className={`grid ${gridCols[columnsDesktop] || gridCols[4]} gap-6`}>
                    {collections.map((collection, index) => (
                        <a key={index} href={collection.link || '#'} className="group block">
                            <div className={`relative ${getAspectRatio()} overflow-hidden bg-gray-100 mb-4`}>
                                {collection.image && (
                                    <Image
                                        src={urlFor(collection.image).width(600).url()}
                                        alt={collection.title || 'Collection'}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                )}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-white">
                                    <h3 className="text-xl md:text-2xl font-bold text-center">
                                        {collection.title}
                                    </h3>
                                </div>
                            </div>
                            {collection.description && (
                                <p className="text-center text-gray-600">{collection.description}</p>
                            )}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
