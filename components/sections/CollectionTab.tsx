'use client';

import { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface TabProduct {
    title?: string;
    price?: string;
    comparePrice?: string;
    image?: any;
    link?: string;
    badge?: string;
}

interface TabItem {
    tabTitle?: string;
    products?: TabProduct[];
}

interface CollectionTabProps {
    heading?: string;
    tabs?: TabItem[];
    itemsPerRow?: number;
    tabStyle?: string;
}

export default function CollectionTab({
    heading,
    tabs = [],
    itemsPerRow = 4,
    tabStyle = 'underline',
}: CollectionTabProps) {
    const [activeTab, setActiveTab] = useState(0);

    if (!tabs || tabs.length === 0) {
        return null;
    }

    const tabStyles: Record<string, string> = {
        underline: 'border-b-2 border-transparent hover:border-black',
        pills: 'bg-gray-100 rounded-full hover:bg-black hover:text-white',
        boxed: 'border border-gray-200 hover:bg-black hover:text-white hover:border-black',
    };

    const activeTabStyles: Record<string, string> = {
        underline: 'border-b-2 border-black',
        pills: 'bg-black text-white rounded-full',
        boxed: 'bg-black text-white border-black',
    };

    const gridCols: Record<number, string> = {
        2: 'grid-cols-2',
        3: 'grid-cols-2 md:grid-cols-3',
        4: 'grid-cols-2 md:grid-cols-4',
        5: 'grid-cols-2 md:grid-cols-5',
        6: 'grid-cols-3 md:grid-cols-6',
    };

    return (
        <section className="section collection-tab py-16">
            <div className="container mx-auto px-4">
                {heading && (
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">{heading}</h2>
                )}

                {/* Tab Navigation */}
                <div className="flex flex-wrap justify-center gap-4 mb-10">
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTab(index)}
                            className={`px-6 py-2 transition-all ${activeTab === index
                                    ? activeTabStyles[tabStyle]
                                    : tabStyles[tabStyle]
                                }`}
                        >
                            {tab.tabTitle}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className={`grid ${gridCols[itemsPerRow] || gridCols[4]} gap-6`}>
                    {tabs[activeTab]?.products?.map((product, index) => (
                        <a key={index} href={product.link || '#'} className="group block">
                            <div className="relative aspect-square overflow-hidden bg-gray-100 mb-4 rounded-lg">
                                {product.badge && (
                                    <span className="absolute top-2 left-2 z-10 bg-black text-white text-xs px-2 py-1 rounded">
                                        {product.badge}
                                    </span>
                                )}
                                {product.image && (
                                    <Image
                                        src={urlFor(product.image).width(400).url()}
                                        alt={product.title || 'Product'}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                )}
                            </div>
                            <h3 className="font-medium mb-1">{product.title}</h3>
                            <div className="flex items-center gap-2">
                                <span className="font-bold">{product.price}</span>
                                {product.comparePrice && (
                                    <span className="text-gray-400 line-through text-sm">{product.comparePrice}</span>
                                )}
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
