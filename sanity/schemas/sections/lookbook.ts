// Lookbook Section Schema
import { Eye } from 'lucide-react';

export const lookbookSection = {
    name: 'lookbookSection',
    title: 'Lookbook',
    type: 'object',
    icon: Eye,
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
            name: 'image',
            title: 'Lookbook Image',
            type: 'image',
            options: { hotspot: true },
            description: 'Main lifestyle/lookbook image',
        },
        {
            name: 'hotspots',
            title: 'Product Hotspots',
            type: 'array',
            description: 'Clickable product spots on the image',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'positionX',
                            title: 'Position X (%)',
                            type: 'number',
                            validation: (Rule: any) => Rule.min(0).max(100),
                            description: 'Horizontal position from left (0-100%)',
                        },
                        {
                            name: 'positionY',
                            title: 'Position Y (%)',
                            type: 'number',
                            validation: (Rule: any) => Rule.min(0).max(100),
                            description: 'Vertical position from top (0-100%)',
                        },
                        { name: 'productTitle', title: 'Product Title', type: 'string' },
                        { name: 'productPrice', title: 'Product Price', type: 'string' },
                        { name: 'productImage', title: 'Product Image', type: 'image' },
                        { name: 'productLink', title: 'Product Link', type: 'string' },
                    ],
                    preview: {
                        select: {
                            title: 'productTitle',
                            media: 'productImage',
                        },
                    },
                },
            ],
        },
        {
            name: 'layout',
            title: 'Layout',
            type: 'string',
            options: {
                list: [
                    { title: 'Full Width', value: 'full' },
                    { title: 'Split (Image + Products List)', value: 'split' },
                ],
            },
            initialValue: 'full',
        },
    ],
    preview: {
        select: {
            title: 'heading',
            media: 'image',
            hotspots: 'hotspots',
        },
        prepare(selection: any) {
            const count = selection.hotspots?.length || 0;
            return {
                title: selection.title || 'Lookbook',
                subtitle: `${count} product hotspot${count !== 1 ? 's' : ''}`,
                media: selection.media,
            };
        },
    },
};
