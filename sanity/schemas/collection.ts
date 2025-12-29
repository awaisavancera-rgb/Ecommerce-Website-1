import { Layers } from 'lucide-react';

export const collection = {
    name: 'collection',
    title: 'Collection',
    type: 'document',
    icon: Layers,
    groups: [
        { name: 'main', title: 'Main Information' },
        { name: 'seo', title: 'SEO' },
    ],
    fields: [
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
            name: 'image',
            title: 'Collection Image',
            type: 'image',
            group: 'main',
            options: { hotspot: true },
        },
        {
            name: 'banner',
            title: 'Banner Image',
            type: 'image',
            group: 'main',
            options: { hotspot: true },
            description: 'Displayed at the top of the collection page.',
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
            group: 'main',
        },
        {
            name: 'sortOrder',
            title: 'Default Sort Order',
            type: 'string',
            group: 'main',
            options: {
                list: [
                    { title: 'Featured', value: 'featured' },
                    { title: 'Best Selling', value: 'best-selling' },
                    { title: 'Alphabetically, A-Z', value: 'title-ascending' },
                    { title: 'Alphabetically, Z-A', value: 'title-descending' },
                    { title: 'Price, low to high', value: 'price-ascending' },
                    { title: 'Price, high to low', value: 'price-descending' },
                    { title: 'Date, old to new', value: 'created-ascending' },
                    { title: 'Date, new to old', value: 'created-descending' },
                ],
            },
            initialValue: 'featured',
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
};
