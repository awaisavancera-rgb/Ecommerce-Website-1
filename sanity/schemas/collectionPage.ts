import { Library } from 'lucide-react';

export const collectionPage = {
    name: 'collectionPage',
    title: 'Collection Page',
    type: 'document',
    icon: Library,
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
                { type: 'mainCollectionSection' },
                { type: 'breadcrumbSection' },
                { type: 'pageHeadingSection' },
                { type: 'heroSection' },
                { type: 'productGridSection' },
                { type: 'newsletterSection' },
                { type: 'bannerSection' },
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
