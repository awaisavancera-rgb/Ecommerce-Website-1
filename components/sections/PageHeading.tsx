import React from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Breadcrumb from './Breadcrumb';

interface PageHeadingProps {
    sectionWidth?: string;
    colorScheme?: string;
    alignment?: string;
    backgroundImage?: any;
    overlayOpacity?: number;
    blocks?: any[];
}

export default function PageHeading({
    sectionWidth = 'stretch_width',
    colorScheme = 'default-color-scheme',
    alignment = 'center',
    backgroundImage,
    overlayOpacity = 0,
    blocks
}: PageHeadingProps) {
    return (
        <div
            className={`section remove_spacing sec__page-heading color-${colorScheme} gradient ${backgroundImage ? 'bg-transparent relative mb-60' : 'mb-60'} flex items-center justify-${alignment === 'center' ? 'center' : alignment === 'right' ? 'end' : 'start'}`}
            style={{
                paddingTop: 'var(--section-pt, 80px)',
                paddingBottom: 'var(--section-pb, 40px)',
                '--overlay-opacity': `${overlayOpacity}%`
            } as React.CSSProperties}
        >
            {backgroundImage && (
                <div className="overlay-bg absolute inset-0 z--1 pointer-none">
                    <Image
                        src={urlFor(backgroundImage).url()}
                        alt="Background"
                        fill
                        className="background-heading object-cover object-center"
                    />
                    <div
                        className="absolute inset-0 bg-black"
                        style={{ opacity: overlayOpacity / 100 }}
                    ></div>
                </div>
            )}
            <div className={sectionWidth}>
                <div className={`heading-content relative text-${alignment}`}>
                    {blocks?.map((block, index) => {
                        switch (block._type) {
                            case 'heading':
                                return (
                                    <h1 key={index} className={`heading-title heading-letter-spacing h2 mt-8 mb-0 ${block.headerSize === 'small' ? 'h3' : block.headerSize === 'large' ? 'h1-size' : ''}`}>
                                        {block.pageTitle || 'Page Title'}
                                    </h1>
                                );
                            case 'description':
                                return (
                                    <div key={index} className="heading-description mt-10 rich__text-m0">
                                        {block.content}
                                    </div>
                                );
                            case 'breadcrumb':
                                return (
                                    <div key={index} className="page-title-breadcrumb">
                                        <Breadcrumb sectionWidth="full_width" />
                                    </div>
                                );
                            default:
                                return null;
                        }
                    })}
                </div>
            </div>
        </div>
    );
}
