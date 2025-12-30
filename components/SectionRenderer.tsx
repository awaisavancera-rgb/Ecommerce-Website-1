// Section Renderer - Maps Sanity section types to React components
import React from 'react';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import ProductGrid from '@/components/ProductGrid';
import Banner from '@/components/Banner';
import Newsletter from '@/components/Newsletter';
import Testimonials from '@/components/Testimonials';
// Phase 1 Glozin theme sections
import Slideshow from '@/components/sections/Slideshow';
import ProductsCarousel from '@/components/sections/ProductsCarousel';
import CollectionList from '@/components/sections/CollectionList';
import BrandLogos from '@/components/sections/BrandLogos';
import IconBox from '@/components/sections/IconBox';
import RichText from '@/components/sections/RichText';
import FAQ from '@/components/sections/FAQ';
// Phase 2 Glozin theme sections
import FeaturedProduct from '@/components/sections/FeaturedProduct';
import ProductsDeal from '@/components/sections/ProductsDeal';
import CollectionTab from '@/components/sections/CollectionTab';
import ProductBundle from '@/components/sections/ProductBundle';
import Lookbook from '@/components/sections/Lookbook';
import MainProduct from '@/components/sections/MainProduct';
import MainCollection from '@/components/sections/MainCollection';
import MainCart from '@/components/sections/MainCart';
import Breadcrumb from '@/components/sections/Breadcrumb';
import PageHeading from '@/components/sections/PageHeading';
import BlogPosts from '@/components/sections/BlogPosts';
import Instagram from '@/components/sections/Instagram';
import RelatedProducts from '@/components/sections/RelatedProducts';

export interface SanitySection {
    _type: string;
    _key: string;
    [key: string]: any;
}

interface SectionRendererProps {
    sections: SanitySection[];
    [key: string]: any;
}

// Map Sanity section types to React components
const sectionComponents: Record<string, React.ComponentType<any>> = {
    // Existing sections
    heroSection: Hero,
    categoryGridSection: CategoryGrid,
    productGridSection: ProductGrid,
    bannerSection: Banner,
    newsletterSection: Newsletter,
    testimonialsSection: Testimonials,
    // Phase 1 Glozin theme sections
    slideshowSection: Slideshow,
    productsCarouselSection: ProductsCarousel,
    collectionListSection: CollectionList,
    brandLogoSection: BrandLogos,
    iconBoxSection: IconBox,
    richTextSection: RichText,
    faqSection: FAQ,
    // Phase 2 Glozin theme sections
    featuredProductSection: FeaturedProduct,
    productsDealSection: ProductsDeal,
    collectionTabSection: CollectionTab,
    productBundleSection: ProductBundle,
    lookbookSection: Lookbook,
    mainProductSection: MainProduct,
    mainCollectionSection: MainCollection,
    mainCartSection: MainCart,
    breadcrumbSection: Breadcrumb,
    pageHeadingSection: PageHeading,
    blogPostsSection: BlogPosts,
    instagramSection: Instagram,
    relatedProductsSection: RelatedProducts,
};

export default function SectionRenderer({ sections, ...extraProps }: SectionRendererProps) {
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

                return <Component key={section._key} {...section} {...extraProps} />;
            })}
        </>
    );
}

