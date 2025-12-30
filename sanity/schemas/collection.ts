import { Layers } from 'lucide-react';

export const collection = {
    name: 'collection',
    title: 'Collection',
    type: 'document',
    icon: Layers,
    groups: [
        { name: 'main', title: 'Main Information' },
        { name: 'display', title: 'Display Settings' },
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

        // --- Display Settings (Dashboard Control) ---
        {
            name: 'defaultLayout',
            title: 'Default Layout',
            type: 'string',
            group: 'display',
            options: {
                list: [
                    { title: 'Grid', value: 'grid' },
                    { title: 'List', value: 'list' },
                ],
                layout: 'radio',
            },
            initialValue: 'grid',
            description: 'Default view mode for products',
        },
        {
            name: 'filterLayout',
            title: 'Filter Layout',
            type: 'string',
            group: 'display',
            options: {
                list: [
                    { title: 'Vertical (Sidebar)', value: 'vertical' },
                    { title: 'Horizontal', value: 'horizontal' },
                    { title: 'Drawer', value: 'drawer' },
                ],
            },
            initialValue: 'vertical',
            description: 'How filters are displayed on the collection page',
        },
        {
            name: 'sidebarPosition',
            title: 'Sidebar Position',
            type: 'string',
            group: 'display',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Right', value: 'right' },
                    { title: 'Hidden', value: 'hidden' },
                ],
                layout: 'radio',
            },
            initialValue: 'left',
            hidden: ({ parent }: any) => parent?.filterLayout !== 'vertical',
        },
        {
            name: 'productsPerRow',
            title: 'Products Per Row',
            type: 'number',
            group: 'display',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(6),
            description: 'Number of products per row on desktop (2-6)',
        },
        {
            name: 'productsPerPage',
            title: 'Products Per Page',
            type: 'number',
            group: 'display',
            initialValue: 16,
            validation: (Rule: any) => Rule.min(4).max(48),
        },
        {
            name: 'enableFiltering',
            title: 'Enable Filtering',
            type: 'boolean',
            group: 'display',
            initialValue: true,
        },
        {
            name: 'enabledFilters',
            title: 'Enabled Filters',
            type: 'array',
            group: 'display',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: 'Price', value: 'price' },
                    { title: 'Availability', value: 'availability' },
                    { title: 'Brand/Vendor', value: 'vendor' },
                    { title: 'Color', value: 'color' },
                    { title: 'Size', value: 'size' },
                ],
            },
            initialValue: ['price', 'availability', 'color', 'size'],
            hidden: ({ parent }: any) => !parent?.enableFiltering,
        },
        {
            name: 'enableSorting',
            title: 'Enable Sorting',
            type: 'boolean',
            group: 'display',
            initialValue: true,
        },
        {
            name: 'enableGridListToggle',
            title: 'Enable Grid/List Toggle',
            type: 'boolean',
            group: 'display',
            initialValue: true,
        },
        {
            name: 'paginationType',
            title: 'Pagination Type',
            type: 'string',
            group: 'display',
            options: {
                list: [
                    { title: 'Page Numbers', value: 'default' },
                    { title: 'Load More Button', value: 'load_more' },
                    { title: 'Infinite Scroll', value: 'infinite' },
                ],
            },
            initialValue: 'default',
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

