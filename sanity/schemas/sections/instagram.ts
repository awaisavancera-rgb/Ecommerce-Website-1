import { Instagram } from 'lucide-react';

export const instagramSection = {
    name: 'instagramSection',
    title: 'Instagram',
    type: 'object',
    icon: Instagram,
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
            initialValue: 'scheme-1'
        },
        {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            initialValue: 'Instagram'
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
        {
            name: 'displayMode',
            title: 'Display Mode',
            type: 'string',
            options: {
                list: [
                    { title: 'Grid', value: 'grid' },
                    { title: 'Carousel', value: 'carousel' },
                ]
            },
            initialValue: 'grid'
        },
        {
            name: 'itemsPerRow',
            title: 'Items per Row',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(8)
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
            initialValue: 'adapt'
        },
        {
            name: 'blocks',
            title: 'Instagram Items',
            type: 'array',
            of: [
                {
                    name: 'instagramItem',
                    title: 'Instagram Item',
                    type: 'object',
                    fields: [
                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                        { name: 'localVideo', title: 'Local Video', type: 'file', options: { accept: 'video/*' } },
                        { name: 'link', title: 'Link', type: 'url' }
                    ]
                }
            ]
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
                title: selection.title || 'Instagram',
            };
        },
    },
};
