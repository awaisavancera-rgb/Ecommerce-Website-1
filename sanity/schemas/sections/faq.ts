// FAQ Section Schema
export const faqSection = {
    name: 'faqSection',
    title: 'FAQ',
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
            name: 'faqs',
            title: 'FAQ Items',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'question', title: 'Question', type: 'string' },
                        { name: 'answer', title: 'Answer', type: 'text', rows: 4 },
                    ],
                    preview: {
                        select: {
                            title: 'question',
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
                    { title: 'Single Column', value: 'single' },
                    { title: 'Two Columns', value: 'two' },
                ],
            },
            initialValue: 'single',
        },
        {
            name: 'expandFirst',
            title: 'Expand First Item',
            type: 'boolean',
            initialValue: true,
        },
    ],
    preview: {
        select: {
            title: 'heading',
            faqs: 'faqs',
        },
        prepare(selection: any) {
            const count = selection.faqs?.length || 0;
            return {
                title: selection.title || 'FAQ',
                subtitle: `${count} question${count !== 1 ? 's' : ''}`,
            };
        },
    },
};
