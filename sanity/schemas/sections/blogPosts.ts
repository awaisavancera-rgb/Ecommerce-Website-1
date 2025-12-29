import { Newspaper } from 'lucide-react';

export const blogPostsSection = {
    name: 'blogPostsSection',
    title: 'Blog Posts',
    type: 'object',
    icon: Newspaper,
    fields: [
        {
            name: 'sectionWidth',
            title: 'Section Width',
            type: 'string',
            options: {
                list: [
                    { title: 'Container', value: 'container' },
                    { title: 'Fluid Container', value: 'fluid_container' },
                    { title: 'Stretch Width', value: 'stretch_width' },
                    { title: 'Full Width', value: 'full_width' },
                ]
            },
            initialValue: 'fluid_container'
        },
        {
            name: 'colorScheme',
            title: 'Color Scheme',
            type: 'string',
            options: {
                list: [
                    { title: 'Default', value: 'default-color-scheme' },
                    { title: 'Scheme 1', value: 'scheme-1' },
                    { title: 'Scheme 2', value: 'scheme-2' },
                ]
            },
            initialValue: 'default-color-scheme'
        },
        {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            initialValue: 'Blog post'
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
        {
            name: 'showViewAll',
            title: 'Show View All Button',
            type: 'boolean',
            initialValue: false
        },
        {
            name: 'blog',
            title: 'Blog',
            type: 'reference',
            to: [{ type: 'blog' }],
        },
        {
            name: 'itemsToShow',
            title: 'Items to Show',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(8)
        },
        {
            name: 'itemsPerRow',
            title: 'Items per Row (Desktop)',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(5)
        },
        {
            name: 'columnGap',
            title: 'Column Gap (px)',
            type: 'number',
            initialValue: 30,
            step: 5
        },
        {
            name: 'imageRatio',
            title: 'Image Ratio',
            type: 'string',
            options: {
                list: [
                    { title: 'Adapt', value: 'adapt' },
                    { title: 'Square', value: 'square' },
                    { title: 'Portrait', value: 'portrait' },
                    { title: 'Landscape', value: 'landscape' },
                    { title: 'Custom', value: 'custom' },
                ]
            },
            initialValue: 'square'
        },
        {
            name: 'showCategory',
            title: 'Show Category',
            type: 'boolean',
            initialValue: true
        },
        {
            name: 'showAuthor',
            title: 'Show Author',
            type: 'boolean',
            initialValue: true
        },
        {
            name: 'showDate',
            title: 'Show Date',
            type: 'boolean',
            initialValue: true
        },
        {
            name: 'showExcerpt',
            title: 'Show Excerpt',
            type: 'boolean',
            initialValue: true
        },
        {
            name: 'carouselSettings',
            title: 'Carousel Settings',
            type: 'object',
            fields: [
                { name: 'showArrow', title: 'Show Arrows', type: 'boolean', initialValue: false },
                {
                    name: 'pagination',
                    title: 'Pagination',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Disable', value: 'disable' },
                            { title: 'Show Dots', value: 'show_dots' },
                            { title: 'Show Dots on Mobile', value: 'show_dots_on_mobile' },
                            { title: 'Show Progress Bar', value: 'show_progress_bar' },
                        ]
                    },
                    initialValue: 'disable'
                },
                { name: 'infinite', title: 'Infinite Loop', type: 'boolean', initialValue: false },
                { name: 'autoplay', title: 'Autoplay', type: 'boolean', initialValue: false },
                { name: 'speed', title: 'Autoplay Speed (s)', type: 'number', initialValue: 5 }
            ]
        }
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Blog Posts',
            };
        },
    },
};
