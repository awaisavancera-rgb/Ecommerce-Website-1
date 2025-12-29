// Icon Box (Features) Section Schema
export const iconBoxSection = {
    name: 'iconBoxSection',
    title: 'Icon Box / Features',
    type: 'object',
    fields: [
        {
            name: 'heading',
            title: 'Section Heading',
            type: 'string',
        },
        {
            name: 'items',
            title: 'Feature Items',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'icon', title: 'Icon', type: 'image' },
                        { name: 'title', title: 'Title', type: 'string' },
                        { name: 'description', title: 'Description', type: 'text', rows: 2 },
                        { name: 'link', title: 'Link (optional)', type: 'string' },
                    ],
                    preview: {
                        select: {
                            title: 'title',
                            media: 'icon',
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
                    { title: 'Row (Horizontal)', value: 'row' },
                    { title: 'Carousel', value: 'carousel' },
                ],
            },
            initialValue: 'row',
        },
        {
            name: 'columnsDesktop',
            title: 'Columns (Desktop)',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(6),
        },
        {
            name: 'iconPosition',
            title: 'Icon Position',
            type: 'string',
            options: {
                list: [
                    { title: 'Top', value: 'top' },
                    { title: 'Left', value: 'left' },
                ],
            },
            initialValue: 'top',
        },
        {
            name: 'textAlignment',
            title: 'Text Alignment',
            type: 'string',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                ],
            },
            initialValue: 'center',
        },
    ],
    preview: {
        select: {
            title: 'heading',
            items: 'items',
        },
        prepare(selection: any) {
            const count = selection.items?.length || 0;
            return {
                title: selection.title || 'Icon Box',
                subtitle: `${count} feature${count !== 1 ? 's' : ''}`,
            };
        },
    },
};
