import { Package } from 'lucide-react';

export const productPage = {
    name: 'productPage',
    title: 'Product Page',
    type: 'document',
    icon: Package,
    fields: [
        {
            name: 'title',
            title: 'Page Title',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'sections',
            title: 'Page Sections',
            type: 'array',
            of: [
                { type: 'mainProductSection' },
                { type: 'relatedProductsSection' },
                { type: 'breadcrumbSection' },
                { type: 'pageHeadingSection' },
                { type: 'heroSection' },
                { type: 'productGridSection' },
                { type: 'newsletterSection' },
                { type: 'bannerSection' },
                { type: 'richTextSection' },
                { type: 'faqSection' },
                { type: 'testimonialsSection' },
                { type: 'brandLogoSection' },
                { type: 'iconBoxSection' },
                { type: 'instagramSection' },
                { type: 'productsCarouselSection' },
                { type: 'collectionListSection' },
            ],
        },
    ],
    preview: {
        select: {
            title: 'title',
            slug: 'slug.current',
        },
        prepare(selection: any) {
            return {
                title: selection.title,
                subtitle: `/${selection.slug}`,
            };
        },
    },
};
