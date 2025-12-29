'use client';

import { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface Hotspot {
    positionX?: number;
    positionY?: number;
    productTitle?: string;
    productPrice?: string;
    productImage?: any;
    productLink?: string;
}

interface LookbookProps {
    heading?: string;
    subheading?: string;
    image?: any;
    hotspots?: Hotspot[];
    layout?: string;
}

export default function Lookbook({
    heading,
    subheading,
    image,
    hotspots = [],
    layout = 'full',
}: LookbookProps) {
    const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

    if (!image) {
        return null;
    }

    return (
        <section className="section lookbook py-16">
            <div className="container mx-auto px-4">
                {(heading || subheading) && (
                    <div className="text-center mb-12">
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                <div className={`${layout === 'split' ? 'flex flex-col md:flex-row gap-8' : ''}`}>
                    {/* Lookbook Image with Hotspots */}
                    <div className={`relative ${layout === 'split' ? 'md:w-2/3' : ''}`}>
                        <div className="relative aspect-[4/5] md:aspect-[16/9] overflow-hidden rounded-lg">
                            <Image
                                src={urlFor(image).width(1200).url()}
                                alt="Lookbook"
                                fill
                                className="object-cover"
                            />

                            {/* Hotspot Markers */}
                            {hotspots.map((hotspot, index) => (
                                <div
                                    key={index}
                                    className="absolute cursor-pointer group"
                                    style={{
                                        left: `${hotspot.positionX}%`,
                                        top: `${hotspot.positionY}%`,
                                        transform: 'translate(-50%, -50%)',
                                    }}
                                    onMouseEnter={() => setActiveHotspot(index)}
                                    onMouseLeave={() => setActiveHotspot(null)}
                                    onClick={() => setActiveHotspot(activeHotspot === index ? null : index)}
                                >
                                    {/* Hotspot Dot */}
                                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
                                        <span className="text-lg">+</span>
                                    </div>

                                    {/* Product Popup */}
                                    {activeHotspot === index && (
                                        <div className="absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-lg shadow-xl p-4 min-w-[200px]">
                                            {hotspot.productImage && (
                                                <div className="relative w-full h-32 mb-3 rounded overflow-hidden">
                                                    <Image
                                                        src={urlFor(hotspot.productImage).width(200).url()}
                                                        alt={hotspot.productTitle || 'Product'}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            )}
                                            <h4 className="font-medium text-sm">{hotspot.productTitle}</h4>
                                            <p className="text-gray-600 text-sm">{hotspot.productPrice}</p>
                                            {hotspot.productLink && (
                                                <a
                                                    href={hotspot.productLink}
                                                    className="text-xs text-blue-600 hover:underline mt-2 block"
                                                >
                                                    View Product →
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Products List (for split layout) */}
                    {layout === 'split' && hotspots.length > 0 && (
                        <div className="md:w-1/3 space-y-4">
                            <h3 className="text-xl font-bold mb-4">Shop the Look</h3>
                            {hotspots.map((hotspot, index) => (
                                <a
                                    key={index}
                                    href={hotspot.productLink || '#'}
                                    className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    {hotspot.productImage && (
                                        <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden">
                                            <Image
                                                src={urlFor(hotspot.productImage).width(100).url()}
                                                alt={hotspot.productTitle || 'Product'}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div>
                                        <h4 className="font-medium text-sm">{hotspot.productTitle}</h4>
                                        <p className="text-gray-600 text-sm">{hotspot.productPrice}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
