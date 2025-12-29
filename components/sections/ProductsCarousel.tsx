'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

declare global {
    interface Window {
        Swiper: any;
    }
}

interface ProductItem {
    title?: string;
    price?: string;
    comparePrice?: string;
    image?: any;
    link?: string;
    badge?: string;
}

interface ProductsCarouselProps {
    heading?: string;
    subheading?: string;
    products?: ProductItem[];
    itemsPerRow?: number;
    autoplay?: boolean;
    showArrows?: boolean;
    showDots?: boolean;
}

export default function ProductsCarousel({
    heading,
    subheading,
    products = [],
    itemsPerRow = 4,
    autoplay = false,
    showArrows = true,
    showDots = false,
}: ProductsCarouselProps) {
    const swiperRef = useRef<HTMLDivElement>(null);
    const swiperInstance = useRef<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.Swiper && swiperRef.current) {
            swiperInstance.current = new window.Swiper(swiperRef.current, {
                slidesPerView: 2,
                spaceBetween: 20,
                loop: products.length > itemsPerRow,
                autoplay: autoplay ? { delay: 5000, disableOnInteraction: false } : false,
                navigation: showArrows ? {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                } : false,
                pagination: showDots ? {
                    el: '.swiper-pagination',
                    clickable: true,
                } : false,
                breakpoints: {
                    640: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: itemsPerRow },
                },
            });
        }

        return () => {
            if (swiperInstance.current) {
                swiperInstance.current.destroy(true, true);
            }
        };
    }, [products, itemsPerRow, autoplay, showArrows, showDots]);

    if (!products || products.length === 0) {
        return null;
    }

    return (
        <section className="section products-carousel py-16">
            <div className="container mx-auto px-4">
                {(heading || subheading) && (
                    <div className="text-center mb-10">
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                <div ref={swiperRef} className="swiper products-carousel-swiper">
                    <div className="swiper-wrapper">
                        {products.map((product, index) => (
                            <div key={index} className="swiper-slide">
                                <div className="product-item">
                                    <a href={product.link || '#'} className="block group">
                                        <div className="relative aspect-square overflow-hidden bg-gray-100 mb-4">
                                            {product.badge && (
                                                <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs px-2 py-1 rounded">
                                                    {product.badge}
                                                </span>
                                            )}
                                            {product.image && (
                                                <Image
                                                    src={urlFor(product.image).width(400).height(400).url()}
                                                    alt={product.title || 'Product'}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            )}
                                        </div>
                                        <h3 className="text-base font-medium mb-1">{product.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold">{product.price}</span>
                                            {product.comparePrice && (
                                                <span className="text-gray-400 line-through text-sm">{product.comparePrice}</span>
                                            )}
                                        </div>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {showArrows && (
                        <>
                            <div className="swiper-button-prev"></div>
                            <div className="swiper-button-next"></div>
                        </>
                    )}
                    {showDots && <div className="swiper-pagination mt-6"></div>}
                </div>
            </div>
        </section>
    );
}
