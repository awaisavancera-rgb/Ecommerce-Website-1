'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface DealProduct {
    title?: string;
    price?: string;
    comparePrice?: string;
    image?: any;
    link?: string;
    discount?: string;
}

interface ProductsDealProps {
    heading?: string;
    subheading?: string;
    endDate?: string;
    products?: DealProduct[];
    backgroundImage?: any;
    showCountdown?: boolean;
    layout?: string;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function ProductsDeal({
    heading,
    subheading,
    endDate,
    products = [],
    backgroundImage,
    showCountdown = true,
    layout = 'carousel',
}: ProductsDealProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        if (!endDate || !showCountdown) return;

        const calculateTimeLeft = () => {
            const difference = new Date(endDate).getTime() - new Date().getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [endDate, showCountdown]);

    if (!products || products.length === 0) {
        return null;
    }

    return (
        <section
            className="section products-deal py-16 relative"
            style={backgroundImage ? {
                backgroundImage: `url(${urlFor(backgroundImage).width(1920).url()})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            } : {}}
        >
            {backgroundImage && <div className="absolute inset-0 bg-black/40" />}

            <div className="container mx-auto px-4 relative z-10">
                {(heading || subheading) && (
                    <div className={`text-center mb-8 ${backgroundImage ? 'text-white' : ''}`}>
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                {/* Countdown Timer */}
                {showCountdown && endDate && (
                    <div className="flex justify-center gap-4 mb-12">
                        {[
                            { value: timeLeft.days, label: 'Days' },
                            { value: timeLeft.hours, label: 'Hours' },
                            { value: timeLeft.minutes, label: 'Minutes' },
                            { value: timeLeft.seconds, label: 'Seconds' },
                        ].map((item, index) => (
                            <div key={index} className="text-center">
                                <div className={`text-3xl md:text-5xl font-bold ${backgroundImage ? 'text-white' : ''} bg-white/10 backdrop-blur px-4 py-3 rounded-lg min-w-[80px]`}>
                                    {String(item.value).padStart(2, '0')}
                                </div>
                                <p className={`text-sm mt-2 ${backgroundImage ? 'text-white/80' : 'text-gray-500'}`}>
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Products */}
                <div className={`grid ${layout === 'single' ? 'grid-cols-1 max-w-lg mx-auto' : 'grid-cols-2 md:grid-cols-4'} gap-6`}>
                    {products.map((product, index) => (
                        <a key={index} href={product.link || '#'} className="group block bg-white rounded-lg overflow-hidden shadow-lg">
                            <div className="relative aspect-square">
                                {product.discount && (
                                    <span className="absolute top-2 right-2 z-10 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                        -{product.discount}
                                    </span>
                                )}
                                {product.image && (
                                    <Image
                                        src={urlFor(product.image).width(400).url()}
                                        alt={product.title || 'Deal product'}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                )}
                            </div>
                            <div className="p-4">
                                <h3 className="font-medium mb-2">{product.title}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-red-500 font-bold">{product.price}</span>
                                    {product.comparePrice && (
                                        <span className="text-gray-400 line-through text-sm">{product.comparePrice}</span>
                                    )}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
