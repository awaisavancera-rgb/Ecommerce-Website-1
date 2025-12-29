'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

declare global {
    interface Window {
        Swiper: any;
    }
}

interface SlideItem {
    image?: any;
    imageMobile?: any;
    overlayOpacity?: number;
    subheading?: string;
    heading?: string;
    description?: string;
    primaryButton?: {
        label?: string;
        link?: string;
        outline?: boolean;
    };
    secondaryButton?: {
        label?: string;
        link?: string;
        outline?: boolean;
    };
    contentPosition?: string;
    contentAlignment?: string;
}

interface SlideshowProps {
    slides?: SlideItem[];
    sectionWidth?: string;
    slideHeight?: string;
    desktopHeight?: number;
    mobileHeight?: number;
    autoplay?: boolean;
    autoplaySpeed?: number;
    showArrows?: boolean;
    showDots?: string;
    slideEffect?: string;
}

export default function Slideshow({
    slides = [],
    sectionWidth = 'full_width',
    slideHeight = 'full_screen',
    desktopHeight = 800,
    mobileHeight = 400,
    autoplay = false,
    autoplaySpeed = 5,
    showArrows = true,
    showDots = 'show',
    slideEffect = 'fade',
}: SlideshowProps) {
    const swiperRef = useRef<HTMLDivElement>(null);
    const swiperInstance = useRef<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.Swiper && swiperRef.current) {
            swiperInstance.current = new window.Swiper(swiperRef.current, {
                effect: slideEffect,
                fadeEffect: { crossFade: true },
                loop: true,
                speed: 600,
                autoplay: autoplay ? {
                    delay: autoplaySpeed * 1000,
                    disableOnInteraction: false,
                } : false,
                navigation: showArrows ? {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                } : false,
                pagination: showDots !== 'hide' ? {
                    el: '.swiper-pagination',
                    clickable: true,
                } : false,
            });
        }

        return () => {
            if (swiperInstance.current) {
                swiperInstance.current.destroy(true, true);
            }
        };
    }, [autoplay, autoplaySpeed, showArrows, showDots, slideEffect]);

    const getPositionClasses = (position?: string) => {
        const posMap: { [key: string]: string } = {
            'top-left': 'items-start justify-start',
            'top-center': 'items-start justify-center',
            'top-right': 'items-start justify-end',
            'middle-left': 'items-center justify-start',
            'middle-center': 'items-center justify-center',
            'middle-right': 'items-center justify-end',
            'bottom-left': 'items-end justify-start',
            'bottom-center': 'items-end justify-center',
            'bottom-right': 'items-end justify-end',
        };
        return posMap[position || 'middle-left'] || posMap['middle-left'];
    };

    const heightStyle = slideHeight === 'custom'
        ? { '--height': `${mobileHeight}px`, '--height-desktop': `${desktopHeight}px` } as React.CSSProperties
        : {};

    if (!slides || slides.length === 0) {
        return null;
    }

    return (
        <section
            className={`section slideshow ${slideEffect} h-${slideHeight}`}
            style={heightStyle}
        >
            <div className={sectionWidth}>
                <div ref={swiperRef} className="swiper slideshow">
                    <div className="swiper-wrapper">
                        {slides.map((slide, index) => (
                            <div key={index} className="swiper-slide">
                                <div className={`sec__inner flex relative h-${slideHeight}`}>
                                    {/* Background Image */}
                                    <div
                                        className="banner__media w-full absolute inset-0 overlay-bg"
                                        style={{ '--overlay-opacity': `${slide.overlayOpacity || 0}%` } as React.CSSProperties}
                                    >
                                        {slide.image && (
                                            <Image
                                                src={urlFor(slide.image).width(1920).url()}
                                                alt={slide.heading || 'Slide image'}
                                                fill
                                                className="object-cover"
                                                priority={index === 0}
                                            />
                                        )}
                                    </div>

                                    {/* Content */}
                                    {(slide.heading || slide.subheading || slide.description) && (
                                        <div className={`sec__content relative z-1 flex w-full ${getPositionClasses(slide.contentPosition)} text-${slide.contentAlignment || 'left'} p-8 md:p-16`}>
                                            <div className="sec__content-inner max-w-2xl">
                                                {slide.subheading && (
                                                    <p className="sec__content-subheading block mb-4 text-sm font-medium">
                                                        {slide.subheading}
                                                    </p>
                                                )}
                                                {slide.heading && (
                                                    <h2 className="sec__content-heading text-4xl md:text-6xl font-bold mb-4">
                                                        {slide.heading}
                                                    </h2>
                                                )}
                                                {slide.description && (
                                                    <p className="sec__content-des mb-8 text-base md:text-lg">
                                                        {slide.description}
                                                    </p>
                                                )}
                                                {(slide.primaryButton?.label || slide.secondaryButton?.label) && (
                                                    <div className="sec__content-btn flex flex-wrap gap-4">
                                                        {slide.primaryButton?.label && (
                                                            <a
                                                                href={slide.primaryButton.link || '#'}
                                                                className={slide.primaryButton.outline ? 'btn-outline' : 'btn-primary'}
                                                            >
                                                                {slide.primaryButton.label}
                                                            </a>
                                                        )}
                                                        {slide.secondaryButton?.label && (
                                                            <a
                                                                href={slide.secondaryButton.link || '#'}
                                                                className={slide.secondaryButton.outline ? 'btn-outline' : 'btn-primary'}
                                                            >
                                                                {slide.secondaryButton.label}
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    {showArrows && (
                        <>
                            <div className="swiper-button-prev"></div>
                            <div className="swiper-button-next"></div>
                        </>
                    )}

                    {/* Pagination Dots */}
                    {showDots !== 'hide' && (
                        <div className={`swiper-pagination ${showDots === 'mobile' ? 'hidden md:hidden' : ''}`}></div>
                    )}
                </div>
            </div>
        </section>
    );
}
