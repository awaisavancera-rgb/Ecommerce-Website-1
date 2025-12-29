// Collection Tab Section Schema
import { ListFilter } from 'lucide-react';

export const collectionTabSection = {
    name: 'collectionTabSection',
    title: 'Collection Tabs',
    type: 'object',
    icon: ListFilter,
    fields: [
        {
            name: 'heading',
            title: 'Section Heading',
            type: 'string',
        },
        {
            name: 'tabs',
            title: 'Tabs',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'tabTitle', title: 'Tab Title', type: 'string' },
                        {
                            name: 'products',
                            title: 'Products',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    fields: [
                                        { name: 'title', title: 'Product Title', type: 'string' },
                                        { name: 'price', title: 'Price', type: 'string' },
                                        { name: 'comparePrice', title: 'Compare at Price', type: 'string' },
                                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                                        { name: 'link', title: 'Product Link', type: 'string' },
                                        { name: 'badge', title: 'Badge', type: 'string' },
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
                    ],
                    preview: {
                        select: {
                            title: 'tabTitle',
                        },
                    },
                },
            ],
        },
        {
            name: 'itemsPerRow',
            title: 'Items Per Row (Desktop)',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(6),
        },
        {
            name: 'tabStyle',
            title: 'Tab Style',
            type: 'string',
            options: {
                list: [
                    { title: 'Underline', value: 'underline' },
                    { title: 'Pills', value: 'pills' },
                    { title: 'Boxed', value: 'boxed' },
                ],
            },
            initialValue: 'underline',
        },
    ],
    preview: {
        select: {
            title: 'heading',
            tabs: 'tabs',
        },
        prepare(selection: any) {
            const tabCount = selection.tabs?.length || 0;
            return {
                title: selection.title || 'Collection Tabs',
                subtitle: `${tabCount} tab${tabCount !== 1 ? 's' : ''}`,
            };
        },
    },
};
