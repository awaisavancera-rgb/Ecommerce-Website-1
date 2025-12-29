// Rich Text Section Schema
export const richTextSection = {
    name: 'richTextSection',
    title: 'Rich Text',
    type: 'object',
    fields: [
        {
            name: 'heading',
            title: 'Heading',
            type: 'string',
        },
        {
            name: 'content',
            title: 'Content',
            type: 'array',
            of: [
                {
                    type: 'block',
                    styles: [
                        { title: 'Normal', value: 'normal' },
                        { title: 'H2', value: 'h2' },
                        { title: 'H3', value: 'h3' },
                        { title: 'H4', value: 'h4' },
                        { title: 'Quote', value: 'blockquote' },
                    ],
                    marks: {
                        decorators: [
                            { title: 'Bold', value: 'strong' },
                            { title: 'Italic', value: 'em' },
                            { title: 'Underline', value: 'underline' },
                        ],
                        annotations: [
                            {
                                name: 'link',
                                type: 'object',
                                title: 'Link',
                                fields: [
                                    { name: 'href', type: 'string', title: 'URL' },
                                ],
                            },
                        ],
                    },
                },
                {
                    type: 'image',
                    options: { hotspot: true },
                },
            ],
        },
        {
            name: 'textAlignment',
            title: 'Text Alignment',
            type: 'string',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                    { title: 'Right', value: 'right' },
                ],
            },
            initialValue: 'left',
        },
        {
            name: 'maxWidth',
            title: 'Content Max Width',
            type: 'string',
            options: {
                list: [
                    { title: 'Small (600px)', value: 'small' },
                    { title: 'Medium (800px)', value: 'medium' },
                    { title: 'Large (1000px)', value: 'large' },
                    { title: 'Full Width', value: 'full' },
                ],
            },
            initialValue: 'medium',
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Rich Text',
                subtitle: 'Rich Text Section',
            };
        },
    },
};
