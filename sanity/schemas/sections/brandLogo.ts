// Brand Logo Section Schema
export const brandLogoSection = {
    name: 'brandLogoSection',
    title: 'Brand Logos',
    type: 'object',
    fields: [
        {
            name: 'heading',
            title: 'Section Heading',
            type: 'string',
        },
        {
            name: 'logos',
            title: 'Brand Logos',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'logo', title: 'Logo Image', type: 'image' },
                        { name: 'alt', title: 'Alt Text', type: 'string' },
                        { name: 'link', title: 'Link (optional)', type: 'string' },
                    ],
                    preview: {
                        select: {
                            title: 'alt',
                            media: 'logo',
                        },
                    },
                },
            ],
        },
        {
            name: 'displayMode',
            title: 'Display Mode',
            type: 'string',
            options: {
                list: [
                    { title: 'Static Grid', value: 'grid' },
                    { title: 'Carousel', value: 'carousel' },
                    { title: 'Marquee (Scrolling)', value: 'marquee' },
                ],
            },
            initialValue: 'carousel',
        },
        {
            name: 'itemsPerRow',
            title: 'Items Per Row',
            type: 'number',
            initialValue: 6,
            validation: (Rule: any) => Rule.min(3).max(8),
        },
        {
            name: 'grayscale',
            title: 'Grayscale Logos',
            type: 'boolean',
            initialValue: true,
            description: 'Show logos in grayscale, color on hover',
        },
    ],
    preview: {
        select: {
            logos: 'logos',
        },
        prepare(selection: any) {
            const count = selection.logos?.length || 0;
            return {
                title: 'Brand Logos',
                subtitle: `${count} logo${count !== 1 ? 's' : ''}`,
            };
        },
    },
};
