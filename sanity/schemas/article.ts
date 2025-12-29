import { FileText } from 'lucide-react';

export const article = {
    name: 'article',
    title: 'Article',
    type: 'document',
    icon: FileText,
    groups: [
        { name: 'main', title: 'Main Content' },
        { name: 'seo', title: 'SEO' },
    ],
    fields: [
        {
            name: 'title',
            title: 'Title',
            type: 'string',
            group: 'main',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            group: 'main',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'author',
            title: 'Author',
            type: 'string',
            group: 'main',
        },
        {
            name: 'blog',
            title: 'Blog',
            type: 'reference',
            to: [{ type: 'blog' }],
            group: 'main',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'publishedAt',
            title: 'Published at',
            type: 'datetime',
            group: 'main',
            initialValue: () => new Date().toISOString(),
        },
        {
            name: 'image',
            title: 'Main image',
            type: 'image',
            group: 'main',
            options: {
                hotspot: true,
            },
        },
        {
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            group: 'main',
            rows: 3,
        },
        {
            name: 'body',
            title: 'Body',
            type: 'array',
            group: 'main',
            of: [
                { type: 'block' },
                { type: 'image' },
            ],
        },
        {
            name: 'tags',
            title: 'Tags',
            type: 'array',
            group: 'main',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags',
            },
        },
        {
            name: 'relatedArticles',
            title: 'Related Articles',
            type: 'array',
            group: 'main',
            of: [{ type: 'reference', to: [{ type: 'article' }] }],
        },

        // --- SEO ---
        {
            name: 'seoTitle',
            title: 'SEO Title',
            type: 'string',
            group: 'seo',
        },
        {
            name: 'seoDescription',
            title: 'SEO Description',
            type: 'text',
            group: 'seo',
        },
        {
            name: 'seoImage',
            title: 'SEO Image',
            type: 'image',
            group: 'seo',
        },
    ],
};
