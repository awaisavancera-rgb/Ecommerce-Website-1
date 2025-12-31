'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import { PortableText } from '@portabletext/react';

declare global {
    interface Window {
        Swiper: any;
    }
}

interface SlideItem {
    image?: any;
    imageMobile?: any;
    localVideo?: any;
    imageOverlayOpacity?: number;
    sliderEffect?: string;
    subheading?: string;
    heading?: string;
    description?: any[];
    firstButtonLabel?: string;
    firstButtonLink?: string;
    firstButtonOutline?: boolean;
    secondButtonLabel?: string;
    secondButtonLink?: string;
    secondButtonOutline?: boolean;
    contentAlignment?: string;
    desktopContentPosition?: string;
    contentWidth?: string;
    maxWidth?: number;
    contentPaddingTopBottom?: number;
    contentPaddingLeftRight?: number;
    showContentBackground?: boolean;
    contentBackground?: string;
    contentOpacity?: number;
    mobileContentAlignment?: string;
}

interface ColorScheme {
    _key: string;
    name: string;
    background?: string;
    text_color?: string;
    heading_color?: string;
    primary_color?: string;
    btn_primary_color?: string;
    btn_primary_background?: string;
    btn_primary_hover_color?: string;
    btn_primary_hover_background?: string;
    btn_outline_color?: string;
    btn_outline_border_color?: string;
}

interface SlideshowProps {
    slides?: SlideItem[];
    sectionWidth?: string;
    slideHeight?: string;
    customDesktopHeight?: number;
    customMobileHeight?: number;
    colorScheme?: string;
    colorSchemes?: ColorScheme[];
    slideEffect?: string;
    revealNextSlide?: boolean;
    showNextBack?: boolean;
    dot?: string;
    desktopDotsPosition?: string;
    autoChangeSlides?: boolean;
    changeSlidesEvery?: number;
    subheadingFontSize?: number;
    subheadingFontWeight?: string;
    subheadingSpacingBottom?: number;
    headingFontSize?: number;
    headingFontWeight?: string;
    headingUppercase?: boolean;
    headingSpacingBottom?: number;
    descriptionFontSize?: number;
    descriptionFontWeight?: string;
    descriptionSpacingBottom?: number;
    mobileShowContentBelowImage?: boolean;
    paddingTop?: number;
    paddingBottom?: number;
    removeDefaultSpace?: boolean;
}

export default function Slideshow({
    slides = [],
    sectionWidth = 'default',
    slideHeight = 'full_screen',
    customDesktopHeight = 800,
    customMobileHeight = 400,
    colorScheme,
    colorSchemes = [],
    slideEffect = 'fade',
    revealNextSlide = false,
    showNextBack = true,
    dot = 'show',
    desktopDotsPosition = 'center',
    autoChangeSlides = false,
    changeSlidesEvery = 5,
    subheadingFontSize = 14,
    subheadingFontWeight = 'body',
    subheadingSpacingBottom = 10,
    headingFontSize = 40,
    headingFontWeight = 'heading',
    headingUppercase = false,
    headingSpacingBottom = 20,
    descriptionFontSize = 16,
    descriptionFontWeight = 'body',
    descriptionSpacingBottom = 30,
    mobileShowContentBelowImage = false,
    paddingTop = 0,
    paddingBottom = 0,
    removeDefaultSpace = false,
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
                slidesPerView: revealNextSlide ? 1.2 : 1,
                centeredSlides: revealNextSlide,
                spaceBetween: revealNextSlide ? 20 : 0,
                autoplay: autoChangeSlides ? {
                    delay: changeSlidesEvery * 1000,
                    disableOnInteraction: false,
                } : false,
                navigation: showNextBack ? {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                } : false,
                pagination: dot !== 'disable' ? {
                    el: '.swiper-pagination',
                    clickable: true,
                    type: 'bullets',
                } : false,
            });
        }

        return () => {
            if (swiperInstance.current) {
                swiperInstance.current.destroy(true, true);
            }
        };
    }, [slideEffect, revealNextSlide, autoChangeSlides, changeSlidesEvery, showNextBack, dot]);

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
        return posMap[position || 'middle-center'] || posMap['middle-center'];
    };

    const getFontWeight = (weight?: string) => {
        switch (weight) {
            case 'subheading': return 'font-medium';
            case 'heading': return 'font-bold';
            default: return 'font-normal';
        }
    };

    const containerClass = sectionWidth === 'full_width' ? 'w-full' :
        sectionWidth === 'fluid_container' ? 'container-fluid mx-auto px-4' :
            sectionWidth === 'stretch_width' ? 'w-full px-4' : 'container mx-auto px-4';

    const heightStyle = slideHeight === 'custom'
        ? { '--height': `${customMobileHeight}px`, '--height-desktop': `${customDesktopHeight}px` } as React.CSSProperties
        : {};

    // Look up the active color scheme
    const activeScheme = colorSchemes.find(s => s._key === colorScheme) || colorSchemes[0];

    // CSS custom properties for color scheme
    const schemeStyles: React.CSSProperties = activeScheme ? {
        '--scheme-background': activeScheme.background || '#ffffff',
        '--scheme-text': activeScheme.text_color || '#444444',
        '--scheme-heading': activeScheme.heading_color || '#111111',
        '--scheme-primary': activeScheme.primary_color || '#D0473E',
        '--scheme-btn-color': activeScheme.btn_primary_color || '#ffffff',
        '--scheme-btn-bg': activeScheme.btn_primary_background || '#111111',
        '--scheme-btn-hover-color': activeScheme.btn_primary_hover_color || '#ffffff',
        '--scheme-btn-hover-bg': activeScheme.btn_primary_hover_background || '#000000',
        '--scheme-outline-color': activeScheme.btn_outline_color || '#111111',
        '--scheme-outline-border': activeScheme.btn_outline_border_color || '#111111',
    } as React.CSSProperties : {};

    if (!slides || slides.length === 0) {
        return null;
    }

    return (
        <section
            className={`section slideshow ${removeDefaultSpace ? 'mb-0' : 'mb-10'}`}
            style={{
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                ...heightStyle,
                ...schemeStyles
            }}
        >
            <div className={containerClass}>
                <div ref={swiperRef} className={`swiper slideshow ${dot === 'show' ? 'pb-10' : ''}`}>
                    <div className="swiper-wrapper">
                        {slides.map((slide, index) => (
                            <div key={index} className="swiper-slide relative">
                                <div className={`sec__inner flex relative h-${slideHeight} overflow-hidden group`}>
                                    {/* Background Media */}
                                    <div
                                        className="banner__media w-full absolute inset-0 z-0"
                                        style={{ opacity: 1 }}
                                    >
                                        {/* Overlay */}
                                        <div
                                            className="absolute inset-0 z-10 bg-black pointer-events-none"
                                            style={{ opacity: (slide.imageOverlayOpacity || 0) / 100 }}
                                        ></div>

                                        {/* Video */}
                                        {slide.localVideo && (
                                            <video
                                                className="w-full h-full object-cover"
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                            >
                                                {/* Assuming localVideo is a file URL from Sanity */}
                                                {/* You might need a helper to get the file URL if it's not directly in slide.localVideo */}
                                            </video>
                                        )}

                                        {/* Images */}
                                        {!slide.localVideo && (
                                            <>
                                                {/* Desktop Image */}
                                                <div className={`${slide.imageMobile ? 'hidden md:block' : 'block'} w-full h-full relative`}>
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
                                                {/* Mobile Image */}
                                                {slide.imageMobile && (
                                                    <div className="md:hidden w-full h-full relative">
                                                        <Image
                                                            src={urlFor(slide.imageMobile).width(800).url()}
                                                            alt={slide.heading || 'Slide image'}
                                                            fill
                                                            className="object-cover"
                                                            priority={index === 0}
                                                        />
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className={`sec__content relative z-20 flex w-full h-full pointer-events-none ${getPositionClasses(slide.desktopContentPosition)}`}>
                                        <div
                                            className={`sec__content-inner pointer-events-auto mx-4 md:mx-16
                                                ${slide.showContentBackground ? 'bg-white/90 backdrop-blur-sm' : ''}
                                            `}
                                            style={{
                                                maxWidth: `${slide.maxWidth || 100}%`,
                                                width: slide.contentWidth === 'full_width' ? '100%' : 'auto',
                                                padding: `${slide.contentPaddingTopBottom || 40}px ${slide.contentPaddingLeftRight || 40}px`,
                                                backgroundColor: slide.showContentBackground ? slide.contentBackground : 'transparent',
                                                opacity: slide.showContentBackground ? (slide.contentOpacity || 100) / 100 : 1,
                                                textAlign: (slide.contentAlignment as any) || 'center',
                                            }}
                                        >
                                            {/* Subheading */}
                                            {slide.subheading && (
                                                <div
                                                    className={`sec__content-subheading mb-4 ${getFontWeight(subheadingFontWeight)}`}
                                                    style={{
                                                        fontSize: `${subheadingFontSize}px`,
                                                        marginBottom: `${subheadingSpacingBottom}px`,
                                                        color: activeScheme?.text_color || '#ffffff',
                                                    }}
                                                >
                                                    {slide.subheading}
                                                </div>
                                            )}

                                            {/* Heading */}
                                            {slide.heading && (
                                                <h2
                                                    className={`sec__content-heading mb-4 ${getFontWeight(headingFontWeight)} ${headingUppercase ? 'uppercase' : ''}`}
                                                    style={{
                                                        fontSize: `${headingFontSize}px`,
                                                        marginBottom: `${headingSpacingBottom}px`,
                                                        lineHeight: 1.2,
                                                        color: activeScheme?.heading_color || '#ffffff',
                                                    }}
                                                    dangerouslySetInnerHTML={{ __html: slide.heading }}
                                                />
                                            )}

                                            {/* Description */}
                                            {slide.description && (
                                                <div
                                                    className={`sec__content-des mb-8 prose max-w-none ${getFontWeight(descriptionFontWeight)}`}
                                                    style={{
                                                        fontSize: `${descriptionFontSize}px`,
                                                        marginBottom: `${descriptionSpacingBottom}px`,
                                                        color: activeScheme?.text_color || '#ffffff',
                                                    }}
                                                >
                                                    <PortableText value={slide.description} />
                                                </div>
                                            )}

                                            {/* Buttons */}
                                            {(slide.firstButtonLabel || slide.secondButtonLabel) && (
                                                <div className={`sec__content-btn flex flex-wrap gap-4 justify-${slide.contentAlignment === 'left' ? 'start' : slide.contentAlignment === 'right' ? 'end' : 'center'}`}>
                                                    {slide.firstButtonLabel && (
                                                        <a
                                                            href={slide.firstButtonLink || '#'}
                                                            className={`btn ${slide.firstButtonOutline ? 'btn-outline' : 'btn-primary'}`}
                                                            style={slide.firstButtonOutline ? {
                                                                color: activeScheme?.btn_outline_color || '#111111',
                                                                borderColor: activeScheme?.btn_outline_border_color || '#111111',
                                                            } : {
                                                                backgroundColor: activeScheme?.btn_primary_background || '#111111',
                                                                color: activeScheme?.btn_primary_color || '#ffffff',
                                                            }}
                                                        >
                                                            {slide.firstButtonLabel}
                                                        </a>
                                                    )}
                                                    {slide.secondButtonLabel && (
                                                        <a
                                                            href={slide.secondButtonLink || '#'}
                                                            className={`btn ${slide.secondButtonOutline ? 'btn-outline' : 'btn-secondary'}`}
                                                            style={slide.secondButtonOutline ? {
                                                                color: activeScheme?.btn_outline_color || '#111111',
                                                                borderColor: activeScheme?.btn_outline_border_color || '#111111',
                                                            } : {
                                                                backgroundColor: activeScheme?.btn_primary_background || '#111111',
                                                                color: activeScheme?.btn_primary_color || '#ffffff',
                                                            }}
                                                        >
                                                            {slide.secondButtonLabel}
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    {showNextBack && (
                        <>
                            <div className="swiper-button-prev !text-white after:!text-2xl"></div>
                            <div className="swiper-button-next !text-white after:!text-2xl"></div>
                        </>
                    )}

                    {/* Pagination Dots */}
                    {dot !== 'disable' && (
                        <div
                            className={`swiper-pagination !bottom-8 ${dot === 'mobile' ? 'hidden md:hidden' : ''} ${desktopDotsPosition === 'left' ? '!left-8 !right-auto !text-left' :
                                desktopDotsPosition === 'right' ? '!right-8 !left-auto !text-right' : ''
                                }`}
                        ></div>
                    )}
                </div>
            </div>
        </section>
    );
}
