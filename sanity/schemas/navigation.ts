import { Menu } from 'lucide-react';

export const navigation = {
    name: 'navigation',
    title: 'Navigation',
    type: 'document',
    icon: Menu,
    // Singleton - only one document
    __experimental_actions: ['update', 'publish'],
    groups: [
        { name: 'header', title: 'Header Menu' },
        { name: 'footer', title: 'Footer' },
    ],
    fields: [
        // --- Header Menu ---
        {
            name: 'headerMenu',
            title: 'Header Menu',
            type: 'array',
            group: 'header',
            of: [
                {
                    type: 'object',
                    name: 'menuItem',
                    title: 'Menu Item',
                    fields: [
                        {
                            name: 'label',
                            title: 'Label',
                            type: 'string',
                            validation: (Rule: any) => Rule.required(),
                        },
                        {
                            name: 'url',
                            title: 'URL',
                            type: 'string',
                            description: 'External URL or internal path (e.g., /collections/all)',
                        },
                        {
                            name: 'reference',
                            title: 'Or Link to Page',
                            type: 'reference',
                            to: [
                                { type: 'collection' },
                                { type: 'product' },
                                { type: 'blog' },
                                { type: 'page' },
                            ],
                            description: 'Alternative to URL - link to a CMS page',
                        },
                        {
                            name: 'submenu',
                            title: 'Submenu Items',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    name: 'submenuItem',
                                    fields: [
                                        {
                                            name: 'label',
                                            title: 'Label',
                                            type: 'string',
                                        },
                                        {
                                            name: 'url',
                                            title: 'URL',
                                            type: 'string',
                                        },
                                        {
                                            name: 'reference',
                                            title: 'Or Link to Page',
                                            type: 'reference',
                                            to: [
                                                { type: 'collection' },
                                                { type: 'product' },
                                                { type: 'blog' },
                                                { type: 'page' },
                                            ],
                                        },
                                    ],
                                    preview: {
                                        select: { title: 'label' },
                                    },
                                },
                            ],
                        },
                    ],
                    preview: {
                        select: {
                            title: 'label',
                            subtitle: 'url',
                        },
                    },
                },
            ],
        },

        // --- Footer Blocks ---
        {
            name: 'footerBlocks',
            title: 'Footer Link Blocks',
            type: 'array',
            group: 'footer',
            of: [
                {
                    type: 'object',
                    name: 'footerBlock',
                    title: 'Footer Block',
                    fields: [
                        {
                            name: 'heading',
                            title: 'Block Heading',
                            type: 'string',
                        },
                        {
                            name: 'links',
                            title: 'Links',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    name: 'footerLink',
                                    fields: [
                                        {
                                            name: 'label',
                                            title: 'Label',
                                            type: 'string',
                                        },
                                        {
                                            name: 'url',
                                            title: 'URL',
                                            type: 'string',
                                        },
                                    ],
                                    preview: {
                                        select: { title: 'label' },
                                    },
                                },
                            ],
                        },
                    ],
                    preview: {
                        select: { title: 'heading' },
                    },
                },
            ],
        },

        // --- Footer Info ---
        {
            name: 'footerCopyright',
            title: 'Copyright Text',
            type: 'string',
            group: 'footer',
            description: 'e.g., "© 2024 Your Store. All rights reserved."',
        },
        {
            name: 'footerDescription',
            title: 'Footer Description',
            type: 'text',
            group: 'footer',
            description: 'Short description shown in footer',
        },
    ],
    preview: {
        prepare() {
            return {
                title: 'Navigation',
                subtitle: 'Header & Footer menus',
            };
        },
    },
};
