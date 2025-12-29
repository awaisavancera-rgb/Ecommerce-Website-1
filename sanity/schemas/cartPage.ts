import { ShoppingCart } from 'lucide-react';

export const cartPage = {
    name: 'cartPage',
    title: 'Cart Page',
    type: 'document',
    icon: ShoppingCart,
    fields: [
        {
            name: 'title',
            title: 'Page Title',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'sections',
            title: 'Page Sections',
            type: 'array',
            of: [
                { type: 'mainCartSection' },
                { type: 'breadcrumbSection' },
                { type: 'pageHeadingSection' },
                { type: 'heroSection' },
                { type: 'newsletterSection' },
            ],
        },
    ],
    preview: {
        select: {
            title: 'title',
        },
        prepare(selection: any) {
            return {
                title: selection.title,
            };
        },
    },
};
