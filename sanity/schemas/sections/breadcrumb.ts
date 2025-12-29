import { ChevronRight } from 'lucide-react';

export const breadcrumbSection = {
    name: 'breadcrumbSection',
    title: 'Breadcrumb',
    type: 'object',
    icon: ChevronRight,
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
            name: 'nextPrev',
            title: 'Show Next/Prev Products',
            type: 'boolean',
            description: 'Only applies to product pages',
            initialValue: false
        }
    ],
    preview: {
        prepare() {
            return {
                title: 'Breadcrumb Navigation',
            };
        },
    },
};
