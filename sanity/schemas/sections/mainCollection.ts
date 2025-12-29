import { List } from 'lucide-react';

export const mainCollectionSection = {
    name: 'mainCollectionSection',
    title: 'Main Collection',
    type: 'object',
    icon: List,
    fields: [
        {
            name: 'collection',
            title: 'Collection Details',
            type: 'object',
            fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'description', title: 'Description', type: 'text' },
                { name: 'image', title: 'Banner Image', type: 'image', options: { hotspot: true } },
            ]
        },
        {
            name: 'settings',
            title: 'Settings',
            type: 'object',
            fields: [
                {
                    name: 'itemsPerRow',
                    title: 'Items Per Row (Desktop)',
                    type: 'number',
                    initialValue: 4,
                    validation: (Rule: any) => Rule.min(2).max(6)
                },
                {
                    name: 'showFilter',
                    title: 'Show Filter',
                    type: 'boolean',
                    initialValue: true
                },
                {
                    name: 'filterType',
                    title: 'Filter Type',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Sidebar', value: 'sidebar' },
                            { title: 'Drawer', value: 'drawer' },
                            { title: 'Horizontal', value: 'horizontal' },
                        ]
                    },
                    initialValue: 'sidebar'
                }
            ]
        }
    ],
    preview: {
        select: {
            title: 'collection.title',
            media: 'collection.image',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Main Collection',
                media: selection.media,
            };
        },
    },
};
