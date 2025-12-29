// Home Page Schema with Page Builder Sections
import { Image, Folder, ShoppingBag, Flag, Mail, MessageSquare } from 'lucide-react';

export const homePage = {
    name: 'homePage',
    title: 'Home Page',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Page Title',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'sections',
            title: 'Page Sections',
            description: 'Drag and drop to reorder sections',
            type: 'array',
            of: [
                // Existing sections
                { type: 'heroSection' },
                { type: 'categoryGridSection' },
                { type: 'productGridSection' },
                { type: 'bannerSection' },
                { type: 'newsletterSection' },
                { type: 'testimonialsSection' },
                // Phase 1 Glozin sections
                { type: 'slideshowSection' },
                { type: 'productsCarouselSection' },
                { type: 'collectionListSection' },
                { type: 'brandLogoSection' },
                { type: 'iconBoxSection' },
                { type: 'richTextSection' },
                { type: 'faqSection' },
                // Phase 2 Glozin sections
                { type: 'featuredProductSection' },
                { type: 'productsDealSection' },
                { type: 'collectionTabSection' },
                { type: 'productBundleSection' },
                { type: 'lookbookSection' },
                { type: 'blogPostsSection' },
                { type: 'instagramSection' },
            ],
        },
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
};

// Hero Section
export const heroSection = {
    name: 'heroSection',
    title: 'Hero Section',
    type: 'object',
    icon: Image,
    fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'subheading', title: 'Subheading', type: 'text', rows: 2 },
        {
            name: 'backgroundImage',
            title: 'Background Image',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'cta',
            title: 'Call to Action',
            type: 'object',
            fields: [
                { name: 'text', title: 'Button Text', type: 'string' },
                { name: 'link', title: 'Button Link', type: 'string' },
            ],
        },
        {
            name: 'textPosition',
            title: 'Text Position',
            type: 'string',
            options: {
                list: ['left', 'center', 'right'],
            },
            initialValue: 'left',
        },
    ],
    preview: {
        select: {
            title: 'heading',
            media: 'backgroundImage',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Hero Section',
                subtitle: 'Hero',
                media: selection.media,
            };
        },
    },
};

// Category Grid Section
export const categoryGridSection = {
    name: 'categoryGridSection',
    title: 'Category Grid',
    type: 'object',
    icon: Folder,
    fields: [
        { name: 'heading', title: 'Section Heading', type: 'string' },
        {
            name: 'categories',
            title: 'Categories',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Title', type: 'string' },
                        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
                        { name: 'link', title: 'Link', type: 'string' },
                    ],
                },
            ],
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Category Grid',
                subtitle: 'Category Grid',
            };
        },
    },
};

// Product Grid Section
export const productGridSection = {
    name: 'productGridSection',
    title: 'Product Grid',
    type: 'object',
    icon: ShoppingBag,
    fields: [
        { name: 'heading', title: 'Section Heading', type: 'string' },
        { name: 'subheading', title: 'Subheading', type: 'string' },
        {
            name: 'productCount',
            title: 'Number of Products',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(1).max(12),
        },
        {
            name: 'collectionSlug',
            title: 'Collection (for future Shopify integration)',
            type: 'string',
            description: 'e.g., "best-sellers", "new-arrivals"',
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Product Grid',
                subtitle: 'Product Grid',
            };
        },
    },
};

// Banner Section
export const bannerSection = {
    name: 'bannerSection',
    title: 'Banner',
    type: 'object',
    icon: Flag,
    fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'text', title: 'Text', type: 'text', rows: 2 },
        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
        {
            name: 'cta',
            title: 'Call to Action',
            type: 'object',
            fields: [
                { name: 'text', title: 'Button Text', type: 'string' },
                { name: 'link', title: 'Button Link', type: 'string' },
            ],
        },
        {
            name: 'layout',
            title: 'Layout',
            type: 'string',
            options: {
                list: ['image-left', 'image-right', 'full-width'],
            },
            initialValue: 'image-left',
        },
    ],
    preview: {
        select: {
            title: 'heading',
            media: 'image',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Banner',
                subtitle: 'Banner',
                media: selection.media,
            };
        },
    },
};

// Newsletter Section
export const newsletterSection = {
    name: 'newsletterSection',
    title: 'Newsletter',
    type: 'object',
    icon: Mail,
    fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'description', title: 'Description', type: 'text', rows: 2 },
        { name: 'buttonText', title: 'Button Text', type: 'string', initialValue: 'Subscribe' },
        { name: 'placeholder', title: 'Input Placeholder', type: 'string', initialValue: 'Enter your email' },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Newsletter',
                subtitle: 'Newsletter',
            };
        },
    },
};

// Testimonials Section
export const testimonialsSection = {
    name: 'testimonialsSection',
    title: 'Testimonials',
    type: 'object',
    icon: MessageSquare,
    fields: [
        { name: 'heading', title: 'Section Heading', type: 'string' },
        {
            name: 'testimonials',
            title: 'Testimonials',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', title: 'Customer Name', type: 'string' },
                        { name: 'text', title: 'Review Text', type: 'text' },
                        { name: 'rating', title: 'Rating (1-5)', type: 'number', validation: (Rule: any) => Rule.min(1).max(5) },
                        { name: 'image', title: 'Customer Image', type: 'image' },
                    ],
                },
            ],
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Testimonials',
                subtitle: 'Testimonials',
            };
        },
    },
};
