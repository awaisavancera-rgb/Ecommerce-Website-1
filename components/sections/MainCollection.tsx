import React from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import ProductGrid from '@/components/ProductGrid';

interface MainCollectionProps {
    collection: {
        title: string;
        description?: string;
        image?: any;
    };
    settings?: {
        itemsPerRow?: number;
        showFilter?: boolean;
        filterType?: string;
    };
}

export default function MainCollection({ collection, settings }: MainCollectionProps) {
    const itemsPerRow = settings?.itemsPerRow || 4;
    const showFilter = settings?.showFilter ?? true;
    const filterType = settings?.filterType || 'sidebar';

    return (
        <section className="section sec__collection-main bls-image-js">
            <div className="container">
                {/* Collection Banner */}
                {collection.image && (
                    <div className="collection-banner mb-30 relative rounded-5 overflow-hidden">
                        <Image
                            src={urlFor(collection.image).url()}
                            alt={collection.title}
                            width={1920}
                            height={400}
                            className="w-full h-auto object-cover"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white p-20 text-center">
                            <h1 className="fs-40 fw-bold mb-10">{collection.title}</h1>
                            {collection.description && (
                                <p className="fs-18 max-w-2xl">{collection.description}</p>
                            )}
                        </div>
                    </div>
                )}

                <div className={`flex flex-nowrap gap ${filterType === 'sidebar' ? 'flex-row' : 'flex-col'}`}>
                    {/* Sidebar Filter */}
                    {showFilter && filterType === 'sidebar' && (
                        <aside className="collection-sidebar w-full md:w-1/4 flex-shrink-0">
                            <div className="sticky top-30">
                                <div className="filter-block mb-30">
                                    <h3 className="fs-18 fw-bold mb-15 border-bottom pb-10">Categories</h3>
                                    <ul className="list-none p-0">
                                        <li className="mb-5"><a href="#" className="hover-primary transition-colors">All Products</a></li>
                                        <li className="mb-5"><a href="#" className="hover-primary transition-colors">New Arrivals</a></li>
                                        <li className="mb-5"><a href="#" className="hover-primary transition-colors">Best Sellers</a></li>
                                    </ul>
                                </div>
                                <div className="filter-block mb-30">
                                    <h3 className="fs-18 fw-bold mb-15 border-bottom pb-10">Price</h3>
                                    <div className="flex flex-col gap-10">
                                        <label className="flex items-center gap-10">
                                            <input type="checkbox" /> $0 - $50
                                        </label>
                                        <label className="flex items-center gap-10">
                                            <input type="checkbox" /> $50 - $100
                                        </label>
                                        <label className="flex items-center gap-10">
                                            <input type="checkbox" /> $100+
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    )}

                    {/* Product Grid */}
                    <div className={`product-grid-container w-full ${showFilter && filterType === 'sidebar' ? 'md:w-3/4' : ''}`}>
                        <div className="collection-toolbar flex justify-between items-center mb-20 pb-10 border-bottom">
                            <div className="toolbar-left">
                                <span className="fs-14 text-gray-500">Showing 1-16 of 32 products</span>
                            </div>
                            <div className="toolbar-right flex gap-20">
                                <select className="bg-transparent border-none fs-14 outline-none cursor-pointer">
                                    <option>Sort by: Featured</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Newest</option>
                                </select>
                            </div>
                        </div>

                        {/* We reuse the existing ProductGrid component but could also implement a custom one if needed */}
                        <ProductGrid
                            heading=""
                            productCount={16}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
