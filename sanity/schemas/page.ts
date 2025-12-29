import { FileText } from 'lucide-react';

export const page = {
    name: 'page',
    title: 'Page',
    type: 'document',
    icon: FileText,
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
                { type: 'heroSection' },
                { type: 'slideshowSection' },
                { type: 'richTextSection' },
                { type: 'bannerSection' },
                { type: 'newsletterSection' },
                { type: 'faqSection' },
                { type: 'testimonialsSection' },
                { type: 'brandLogoSection' },
                { type: 'iconBoxSection' },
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
