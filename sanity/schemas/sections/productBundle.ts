// Product Bundle Section Schema
import { Package } from 'lucide-react';

export const productBundleSection = {
    name: 'productBundleSection',
    title: 'Product Bundle',
    type: 'object',
    icon: Package,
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
            name: 'bundleTitle',
            title: 'Bundle Title',
            type: 'string',
            description: 'e.g., "Complete Look Bundle"',
        },
        {
            name: 'products',
            title: 'Bundle Products',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Product Title', type: 'string' },
                        { name: 'price', title: 'Individual Price', type: 'string' },
                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                        { name: 'link', title: 'Product Link', type: 'string' },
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
            name: 'bundlePrice',
            title: 'Bundle Price',
            type: 'string',
            description: 'Discounted total price when buying the bundle',
        },
        {
            name: 'originalPrice',
            title: 'Original Total Price',
            type: 'string',
            description: 'Sum of individual product prices',
        },
        {
            name: 'savings',
            title: 'Savings Text',
            type: 'string',
            description: 'e.g., "Save $50" or "Save 20%"',
        },
        {
            name: 'ctaText',
            title: 'Button Text',
            type: 'string',
            initialValue: 'Add Bundle to Cart',
        },
    ],
    preview: {
        select: {
            title: 'bundleTitle',
            products: 'products',
        },
        prepare(selection: any) {
            const count = selection.products?.length || 0;
            return {
                title: selection.title || 'Product Bundle',
                subtitle: `${count} product${count !== 1 ? 's' : ''} in bundle`,
            };
        },
    },
};
