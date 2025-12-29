import React from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import { Instagram as InstagramIcon } from 'lucide-react';

interface InstagramProps {
    heading?: string;
    description?: string;
    displayMode?: 'grid' | 'carousel';
    itemsPerRow?: number;
    columnGap?: number;
    imageRatio?: string;
    blocks?: any[];
    sectionWidth?: string;
    colorScheme?: string;
}

export default function Instagram({
    heading = 'Instagram',
    description,
    displayMode = 'grid',
    itemsPerRow = 4,
    columnGap = 30,
    imageRatio = 'adapt',
    blocks,
    sectionWidth = 'fluid_container',
    colorScheme = 'scheme-1'
}: InstagramProps) {
    // Mock items if no blocks are provided
    const items = blocks || Array.from({ length: itemsPerRow }).map((_, i) => ({
        _key: i.toString(),
        image: null,
        link: '#'
    }));

    return (
        <section className={`section sec__instagram color-${colorScheme} gradient py-50`}>
            <div className={sectionWidth}>
                {(heading || description) && (
                    <div className="section__header mb-33 text-center flex flex-col items-center">
                        {heading && <h2 className="section__header-heading h2 mt-0 mb-10">{heading}</h2>}
                        {description && <div className="section__header-des rich__text-m0">{description}</div>}
                    </div>
                )}

                <div
                    className={`instagram-list ${displayMode === 'grid' ? 'grid' : 'flex overflow-x-auto pb-20'}`}
                    style={{
                        gridTemplateColumns: displayMode === 'grid' ? `repeat(${itemsPerRow}, minmax(0, 1fr))` : 'none',
                        columnGap: `${columnGap}px`,
                        gap: displayMode === 'carousel' ? `${columnGap}px` : undefined
                    }}
                >
                    {items.map((item: any, index: number) => (
                        <div key={item._key || index} className={`instagram-item group relative rounded overflow-hidden hover-effect ${displayMode === 'carousel' ? 'flex-shrink-0 w-64' : ''}`}>
                            <div className={`relative aspect-${imageRatio === 'square' ? '1/1' : imageRatio === 'portrait' ? '3/4' : imageRatio === 'landscape' ? '4/3' : '3/4'}`}>
                                {item.image ? (
                                    <Image
                                        src={urlFor(item.image).url()}
                                        alt="Instagram"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="bg-gray-100 w-full h-full flex items-center justify-center text-gray-400">
                                        No Image
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="bg-white w-50 h-50 rounded-full flex items-center justify-center shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
                                        <InstagramIcon size={20} className="text-black" />
                                    </div>
                                </div>
                            </div>
                            {item.link && (
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10">
                                    <span className="sr-only">View on Instagram</span>
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
