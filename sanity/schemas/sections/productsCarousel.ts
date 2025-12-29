// Products Carousel Section Schema
import { LayoutGrid } from 'lucide-react';

export const productsCarouselSection = {
    name: 'productsCarouselSection',
    title: 'Products Carousel',
    type: 'object',
    icon: LayoutGrid,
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
            name: 'products',
            title: 'Products',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Product Title', type: 'string' },
                        { name: 'price', title: 'Price', type: 'string' },
                        { name: 'comparePrice', title: 'Compare at Price', type: 'string' },
                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                        { name: 'link', title: 'Product Link', type: 'string' },
                        { name: 'badge', title: 'Badge', type: 'string', description: 'e.g., "Sale", "New"' },
                    ],
                    preview: {
                        select: {
                            title: 'title',
                            media: 'image',
                        },
                    },
                },
            ],
        },
        {
            name: 'itemsPerRow',
            title: 'Items Per Row (Desktop)',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(6),
        },
        {
            name: 'autoplay',
            title: 'Auto Play',
            type: 'boolean',
            initialValue: false,
        },
        {
            name: 'showArrows',
            title: 'Show Arrows',
            type: 'boolean',
            initialValue: true,
        },
        {
            name: 'showDots',
            title: 'Show Dots',
            type: 'boolean',
            initialValue: false,
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Products Carousel',
                subtitle: 'Products Carousel',
            };
        },
    },
};
