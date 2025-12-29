// Section Renderer - Maps Sanity section types to React components
import React from 'react';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import ProductGrid from '@/components/ProductGrid';
import Banner from '@/components/Banner';
import Newsletter from '@/components/Newsletter';
import Testimonials from '@/components/Testimonials';

export interface SanitySection {
    _type: string;
    _key: string;
    [key: string]: any;
}

interface SectionRendererProps {
    sections: SanitySection[];
}

// Map Sanity section types to React components
const sectionComponents: Record<string, React.ComponentType<any>> = {
    heroSection: Hero,
    categoryGridSection: CategoryGrid,
    productGridSection: ProductGrid,
    bannerSection: Banner,
    newsletterSection: Newsletter,
    testimonialsSection: Testimonials,
};

export default function SectionRenderer({ sections }: SectionRendererProps) {
    if (!sections || sections.length === 0) {
        return null;
    }

    return (
        <>
            {sections.map((section) => {
                const Component = sectionComponents[section._type];

                if (!Component) {
                    console.warn(`Unknown section type: ${section._type}`);
                    return null;
                }

                return <Component key={section._key} {...section} />;
            })}
        </>
    );
}
