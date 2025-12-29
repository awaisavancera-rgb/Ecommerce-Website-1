// Products Deal Section Schema (with countdown timer)
import { Clock } from 'lucide-react';

export const productsDealSection = {
    name: 'productsDealSection',
    title: 'Products Deal',
    type: 'object',
    icon: Clock,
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
            name: 'endDate',
            title: 'Deal End Date',
            type: 'datetime',
            description: 'Countdown timer will count down to this date',
        },
        {
            name: 'products',
            title: 'Deal Products',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Product Title', type: 'string' },
                        { name: 'price', title: 'Sale Price', type: 'string' },
                        { name: 'comparePrice', title: 'Original Price', type: 'string' },
                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                        { name: 'link', title: 'Product Link', type: 'string' },
                        { name: 'discount', title: 'Discount Percentage', type: 'string', description: 'e.g., "30%"' },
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
            name: 'backgroundImage',
            title: 'Background Image',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'showCountdown',
            title: 'Show Countdown Timer',
            type: 'boolean',
            initialValue: true,
        },
        {
            name: 'layout',
            title: 'Layout',
            type: 'string',
            options: {
                list: [
                    { title: 'Grid', value: 'grid' },
                    { title: 'Carousel', value: 'carousel' },
                    { title: 'Single Product Focus', value: 'single' },
                ],
            },
            initialValue: 'carousel',
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Products Deal',
                subtitle: 'Deal with Countdown',
            };
        },
    },
};
