// Site Settings Schema - Header, Footer, Global Settings
export const siteSettings = {
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    fields: [
        {
            name: 'siteName',
            title: 'Site Name',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'logo',
            title: 'Logo',
            type: 'image',
            options: {
                hotspot: true,
            },
        },
        {
            name: 'announcementBar',
            title: 'Announcement Bar',
            type: 'object',
            fields: [
                { name: 'enabled', title: 'Show Announcement', type: 'boolean' },
                { name: 'text', title: 'Text', type: 'string' },
                { name: 'link', title: 'Link', type: 'url' },
            ],
        },
        {
            name: 'navigation',
            title: 'Navigation Menu',
            type: 'array',
            of: [
                {
                    type: 'object',
                    name: 'navItem',
                    title: 'Navigation Item',
                    fields: [
                        { name: 'title', title: 'Title', type: 'string' },
                        { name: 'url', title: 'URL', type: 'string' },
                        {
                            name: 'submenu',
                            title: 'Submenu',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    fields: [
                                        { name: 'title', title: 'Title', type: 'string' },
                                        { name: 'url', title: 'URL', type: 'string' },
                                    ],
                                },
                            ],
                        },
                        {
                            name: 'promotionalImage',
                            title: 'Promotional Image (for mega menu)',
                            type: 'image',
                            options: { hotspot: true },
                        },
                    ],
                },
            ],
        },
        {
            name: 'footerLinks',
            title: 'Footer Link Sections',
            type: 'array',
            of: [
                {
                    type: 'object',
                    name: 'linkSection',
                    title: 'Link Section',
                    fields: [
                        { name: 'title', title: 'Section Title', type: 'string' },
                        {
                            name: 'links',
                            title: 'Links',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    fields: [
                                        { name: 'title', title: 'Title', type: 'string' },
                                        { name: 'url', title: 'URL', type: 'string' },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            name: 'contactInfo',
            title: 'Contact Information',
            type: 'object',
            fields: [
                { name: 'address', title: 'Address', type: 'string' },
                { name: 'phone', title: 'Phone', type: 'string' },
                { name: 'email', title: 'Email', type: 'string' },
            ],
        },
        {
            name: 'socialLinks',
            title: 'Social Links',
            type: 'object',
            fields: [
                { name: 'facebook', title: 'Facebook', type: 'url' },
                { name: 'instagram', title: 'Instagram', type: 'url' },
                { name: 'twitter', title: 'Twitter/X', type: 'url' },
                { name: 'youtube', title: 'YouTube', type: 'url' },
            ],
        },
    ],
    preview: {
        select: {
            title: 'siteName',
        },
    },
};
