'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

declare global {
    interface Window {
        Swiper: any;
    }
}

interface LogoItem {
    logo?: any;
    alt?: string;
    link?: string;
}

interface BrandLogosProps {
    heading?: string;
    logos?: LogoItem[];
    displayMode?: string;
    itemsPerRow?: number;
    grayscale?: boolean;
}

export default function BrandLogos({
    heading,
    logos = [],
    displayMode = 'carousel',
    itemsPerRow = 6,
    grayscale = true,
}: BrandLogosProps) {
    const swiperRef = useRef<HTMLDivElement>(null);
    const swiperInstance = useRef<any>(null);

    useEffect(() => {
        if (displayMode === 'carousel' && typeof window !== 'undefined' && window.Swiper && swiperRef.current) {
            swiperInstance.current = new window.Swiper(swiperRef.current, {
                slidesPerView: 3,
                spaceBetween: 30,
                loop: true,
                autoplay: { delay: 3000, disableOnInteraction: false },
                breakpoints: {
                    640: { slidesPerView: 4 },
                    768: { slidesPerView: 5 },
                    1024: { slidesPerView: itemsPerRow },
                },
            });
        }

        return () => {
            if (swiperInstance.current) {
                swiperInstance.current.destroy(true, true);
            }
        };
    }, [displayMode, itemsPerRow]);

    if (!logos || logos.length === 0) {
        return null;
    }

    const logoStyles = grayscale ? 'grayscale hover:grayscale-0 transition-all duration-300' : '';

    const renderLogo = (item: LogoItem, index: number) => {
        const logoContent = item.logo && (
            <Image
                src={urlFor(item.logo).width(200).url()}
                alt={item.alt || 'Brand logo'}
                width={150}
                height={80}
                className={`object-contain ${logoStyles}`}
            />
        );

        if (item.link) {
            return (
                <a key={index} href={item.link} className="flex items-center justify-center p-4">
                    {logoContent}
                </a>
            );
        }

        return (
            <div key={index} className="flex items-center justify-center p-4">
                {logoContent}
            </div>
        );
    };

    return (
        <section className="section brand-logos py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                {heading && (
                    <h2 className="text-2xl font-bold text-center mb-8">{heading}</h2>
                )}

                {displayMode === 'grid' && (
                    <div className={`grid grid-cols-3 md:grid-cols-${itemsPerRow} gap-8 items-center`}>
                        {logos.map(renderLogo)}
                    </div>
                )}

                {displayMode === 'carousel' && (
                    <div ref={swiperRef} className="swiper brand-logos-swiper">
                        <div className="swiper-wrapper items-center">
                            {logos.map((logo, index) => (
                                <div key={index} className="swiper-slide">
                                    {renderLogo(logo, index)}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {displayMode === 'marquee' && (
                    <div className="overflow-hidden">
                        <div className="flex animate-marquee">
                            {[...logos, ...logos].map((logo, index) => (
                                <div key={index} className="flex-shrink-0 px-8">
                                    {renderLogo(logo, index)}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
