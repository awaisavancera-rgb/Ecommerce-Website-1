import { Package } from 'lucide-react';

export const product = {
    name: 'product',
    title: 'Product',
    type: 'document',
    icon: Package,
    groups: [
        { name: 'main', title: 'Main Information' },
        { name: 'media', title: 'Media' },
        { name: 'variants', title: 'Variants & Options' },
        { name: 'details', title: 'Details & Specs' },
        { name: 'seo', title: 'SEO' },
    ],
    fields: [
        // --- Main Information ---
        {
            name: 'title',
            title: 'Title',
            type: 'string',
            group: 'main',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            group: 'main',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'price',
            title: 'Price',
            type: 'number',
            group: 'main',
            validation: (Rule: any) => Rule.required().min(0),
        },
        {
            name: 'compareAtPrice',
            title: 'Compare at Price (Sale Price)',
            type: 'number',
            group: 'main',
            description: 'Original price before discount. Leave blank if not on sale.',
        },
        {
            name: 'vendor',
            title: 'Vendor',
            type: 'string',
            group: 'main',
        },
        {
            name: 'rating',
            title: 'Rating',
            type: 'number',
            group: 'main',
            validation: (Rule: any) => Rule.min(0).max(5),
            initialValue: 5,
        },
        {
            name: 'reviewCount',
            title: 'Review Count',
            type: 'number',
            group: 'main',
            initialValue: 0,
        },

        // --- Media ---
        {
            name: 'images',
            title: 'Gallery',
            type: 'array',
            group: 'media',
            of: [
                {
                    type: 'object',
                    name: 'galleryImage',
                    title: 'Gallery Image',
                    fields: [
                        {
                            name: 'image',
                            title: 'Image',
                            type: 'image',
                            options: { hotspot: true },
                            validation: (Rule: any) => Rule.required(),
                        },
                        {
                            name: 'alt',
                            title: 'Alt Text',
                            type: 'string',
                            description: 'Describe the image for accessibility',
                        },
                        {
                            name: 'isActive',
                            title: 'Active / Published',
                            type: 'boolean',
                            initialValue: true,
                            description: 'Uncheck to hide this image from the gallery',
                        },
                        {
                            name: 'colorOption',
                            title: 'Associated Color Option',
                            type: 'string',
                            description: 'Optional: Link this image to a specific color (e.g., "Red", "Blue")',
                        },
                    ],
                    preview: {
                        select: {
                            media: 'image',
                            alt: 'alt',
                            isActive: 'isActive',
                            colorOption: 'colorOption',
                        },
                        prepare({ media, alt, isActive, colorOption }: any) {
                            const status = isActive === false ? '🔴 Hidden' : '🟢 Active';
                            const subtitle = [status, colorOption].filter(Boolean).join(' • ');
                            return {
                                title: alt || 'Untitled Image',
                                subtitle,
                                media,
                            };
                        },
                    },
                },
            ],
            validation: (Rule: any) => Rule.required().min(1),
        },

        // --- Variants & Options ---
        {
            name: 'options',
            title: 'Product Options',
            type: 'array',
            group: 'variants',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', title: 'Option Name', type: 'string', description: 'e.g. Color, Size' },
                        { name: 'values', title: 'Values', type: 'array', of: [{ type: 'string' }] },
                    ],
                },
            ],
        },
        {
            name: 'variants',
            title: 'Variants',
            type: 'array',
            group: 'variants',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Variant Title', type: 'string' },
                        { name: 'price', title: 'Price', type: 'number' },
                        { name: 'sku', title: 'SKU', type: 'string' },
                        { name: 'inventory', title: 'Inventory Quantity', type: 'number' },
                        {
                            name: 'options',
                            title: 'Selected Options',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    fields: [
                                        { name: 'name', title: 'Option Name', type: 'string' },
                                        { name: 'value', title: 'Value', type: 'string' },
                                    ],
                                },
                            ],
                        },
                        { name: 'image', title: 'Variant Image', type: 'image' },
                    ],
                },
            ],
        },

        // --- Details & Specs ---
        {
            name: 'description',
            title: 'Description',
            type: 'array',
            group: 'details',
            of: [{ type: 'block' }],
        },
        {
            name: 'shortDescription',
            title: 'Short Description',
            type: 'text',
            group: 'details',
            rows: 3,
        },
        {
            name: 'specifications',
            title: 'Specifications',
            type: 'array',
            group: 'details',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', title: 'Name', type: 'string' },
                        { name: 'value', title: 'Value', type: 'string' },
                    ],
                },
            ],
        },
        {
            name: 'badges',
            title: 'Badges',
            type: 'array',
            group: 'details',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: 'New', value: 'new' },
                    { title: 'Sale', value: 'sale' },
                    { title: 'Sold Out', value: 'soldout' },
                    { title: 'Hot', value: 'hot' },
                ],
            },
        },
        {
            name: 'relatedProducts',
            title: 'Related Products',
            type: 'array',
            group: 'details',
            of: [{ type: 'reference', to: [{ type: 'product' }] }],
        },

        // --- SEO ---
        {
            name: 'seoTitle',
            title: 'SEO Title',
            type: 'string',
            group: 'seo',
        },
        {
            name: 'seoDescription',
            title: 'SEO Description',
            type: 'text',
            group: 'seo',
        },
        {
            name: 'seoImage',
            title: 'SEO Image',
            type: 'image',
            group: 'seo',
        },
    ],
    preview: {
        select: {
            title: 'title',
            media: 'images.0',
            price: 'price',
        },
        prepare({ title, media, price }: any) {
            return {
                title,
                subtitle: price ? `$${price}` : '',
                media,
            };
        },
    },
};
