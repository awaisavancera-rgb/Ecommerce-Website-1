import { Type } from 'lucide-react';

export const pageHeadingSection = {
    name: 'pageHeadingSection',
    title: 'Page Heading',
    type: 'object',
    icon: Type,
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
            initialValue: 'stretch_width'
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
            name: 'alignment',
            title: 'Alignment',
            type: 'string',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                    { title: 'Right', value: 'right' },
                ]
            },
            initialValue: 'center'
        },
        {
            name: 'backgroundImage',
            title: 'Background Image',
            type: 'image',
            options: { hotspot: true }
        },
        {
            name: 'overlayOpacity',
            title: 'Overlay Opacity',
            type: 'number',
            initialValue: 0,
            validation: (Rule: any) => Rule.min(0).max(100)
        },
        {
            name: 'blocks',
            title: 'Content Blocks',
            type: 'array',
            of: [
                {
                    name: 'heading',
                    title: 'Heading',
                    type: 'object',
                    fields: [
                        { name: 'pageTitle', title: 'Custom Title', type: 'string', description: 'Leave blank to use page title' },
                        {
                            name: 'headerSize',
                            title: 'Font Size',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'Default', value: 'default' },
                                    { title: 'Small', value: 'small' },
                                    { title: 'Large', value: 'large' },
                                ]
                            },
                            initialValue: 'default'
                        }
                    ]
                },
                {
                    name: 'description',
                    title: 'Description',
                    type: 'object',
                    fields: [
                        { name: 'content', title: 'Content', type: 'text' }
                    ]
                },
                {
                    name: 'breadcrumb',
                    title: 'Breadcrumb',
                    type: 'object',
                    fields: [
                        { name: 'show', title: 'Show Breadcrumb', type: 'boolean', initialValue: true }
                    ]
                }
            ]
        }
    ],
    preview: {
        select: {
            title: 'blocks.0.pageTitle',
            media: 'backgroundImage'
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Page Heading',
                media: selection.media
            };
        }
    }
};
