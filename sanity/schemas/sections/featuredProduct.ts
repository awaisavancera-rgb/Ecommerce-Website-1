// Featured Product Section Schema
import { Star } from 'lucide-react';

export const featuredProductSection = {
    name: 'featuredProductSection',
    title: 'Featured Product',
    type: 'object',
    icon: Star,
    fields: [
        {
            name: 'heading',
            title: 'Section Heading',
            type: 'string',
        },
        {
            name: 'subheading',
            title: 'Subheading',
            type: 'string',
        },
        {
            name: 'product',
            title: 'Product',
            type: 'object',
            fields: [
                { name: 'title', title: 'Product Title', type: 'string' },
                { name: 'description', title: 'Description', type: 'text', rows: 4 },
                { name: 'price', title: 'Price', type: 'string' },
                { name: 'comparePrice', title: 'Compare at Price', type: 'string' },
                { name: 'image', title: 'Main Image', type: 'image', options: { hotspot: true } },
                { name: 'gallery', title: 'Gallery Images', type: 'array', of: [{ type: 'image' }] },
                { name: 'link', title: 'Product Link', type: 'string' },
                { name: 'badge', title: 'Badge (e.g., Sale, New)', type: 'string' },
            ],
        },
        {
            name: 'features',
            title: 'Product Features',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'icon', title: 'Icon', type: 'image' },
                        { name: 'text', title: 'Feature Text', type: 'string' },
                    ],
                },
            ],
        },
        {
            name: 'layout',
            title: 'Layout',
            type: 'string',
            options: {
                list: [
                    { title: 'Image Left', value: 'image-left' },
                    { title: 'Image Right', value: 'image-right' },
                ],
            },
            initialValue: 'image-left',
        },
    ],
    preview: {
        select: {
            title: 'product.title',
            media: 'product.image',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Featured Product',
                subtitle: 'Featured Product Section',
                media: selection.media,
            };
        },
    },
};
