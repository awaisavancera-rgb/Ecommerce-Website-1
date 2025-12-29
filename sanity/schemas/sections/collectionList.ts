// Collection List Section Schema
export const collectionListSection = {
    name: 'collectionListSection',
    title: 'Collection List',
    type: 'object',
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
            name: 'collections',
            title: 'Collections',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Collection Title', type: 'string' },
                        { name: 'description', title: 'Description', type: 'string' },
                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                        { name: 'link', title: 'Collection Link', type: 'string' },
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
            name: 'layout',
            title: 'Layout',
            type: 'string',
            options: {
                list: [
                    { title: 'Grid', value: 'grid' },
                    { title: 'Carousel', value: 'carousel' },
                ],
            },
            initialValue: 'grid',
        },
        {
            name: 'columnsDesktop',
            title: 'Columns (Desktop)',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(6),
        },
        {
            name: 'imageRatio',
            title: 'Image Ratio',
            type: 'string',
            options: {
                list: [
                    { title: 'Square', value: 'square' },
                    { title: 'Portrait', value: 'portrait' },
                    { title: 'Landscape', value: 'landscape' },
                ],
            },
            initialValue: 'square',
        },
    ],
    preview: {
        select: {
            title: 'heading',
            collections: 'collections',
        },
        prepare(selection: any) {
            const count = selection.collections?.length || 0;
            return {
                title: selection.title || 'Collection List',
                subtitle: `${count} collection${count !== 1 ? 's' : ''}`,
            };
        },
    },
};
