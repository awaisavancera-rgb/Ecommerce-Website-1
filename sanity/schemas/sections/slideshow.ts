// Slideshow Section Schema - Based on Glozin Shopify Theme
import { Play } from 'lucide-react';

export const slideshowSection = {
    name: 'slideshowSection',
    title: 'Slideshow',
    type: 'object',
    icon: Play,
    groups: [
        { name: 'content', title: 'Content' },
        { name: 'settings', title: 'Settings' },
        { name: 'carousel', title: 'Carousel' },
    ],
    fields: [
        // Slides Array
        {
            name: 'slides',
            title: 'Slides',
            type: 'array',
            group: 'content',
            of: [{ type: 'slideItem' }],
            validation: (Rule: any) => Rule.max(10),
        },
        // Section Settings
        {
            name: 'sectionWidth',
            title: 'Section Width',
            type: 'string',
            group: 'settings',
            options: {
                list: [
                    { title: 'Container', value: 'container' },
                    { title: 'Fluid Container', value: 'fluid_container' },
                    { title: 'Stretch Width', value: 'stretch_width' },
                    { title: 'Full Width', value: 'full_width' },
                ],
            },
            initialValue: 'full_width',
        },
        {
            name: 'slideHeight',
            title: 'Slide Height',
            type: 'string',
            group: 'settings',
            options: {
                list: [
                    { title: 'Full Screen', value: 'full_screen' },
                    { title: 'Adapt to Image', value: 'adapt' },
                    { title: 'Custom', value: 'custom' },
                ],
            },
            initialValue: 'full_screen',
        },
        {
            name: 'desktopHeight',
            title: 'Desktop Height (px)',
            type: 'number',
            group: 'settings',
            initialValue: 800,
            hidden: ({ parent }: any) => parent?.slideHeight !== 'custom',
        },
        {
            name: 'mobileHeight',
            title: 'Mobile Height (px)',
            type: 'number',
            group: 'settings',
            initialValue: 400,
            hidden: ({ parent }: any) => parent?.slideHeight !== 'custom',
        },
        // Carousel Settings
        {
            name: 'autoplay',
            title: 'Auto Play',
            type: 'boolean',
            group: 'carousel',
            initialValue: false,
        },
        {
            name: 'autoplaySpeed',
            title: 'Auto Play Speed (seconds)',
            type: 'number',
            group: 'carousel',
            initialValue: 5,
            validation: (Rule: any) => Rule.min(2).max(10),
        },
        {
            name: 'showArrows',
            title: 'Show Navigation Arrows',
            type: 'boolean',
            group: 'carousel',
            initialValue: true,
        },
        {
            name: 'showDots',
            title: 'Show Pagination Dots',
            type: 'string',
            group: 'carousel',
            options: {
                list: [
                    { title: 'Hide', value: 'hide' },
                    { title: 'Show Always', value: 'show' },
                    { title: 'Show on Mobile Only', value: 'mobile' },
                ],
            },
            initialValue: 'show',
        },
        {
            name: 'slideEffect',
            title: 'Transition Effect',
            type: 'string',
            group: 'carousel',
            options: {
                list: [
                    { title: 'Fade', value: 'fade' },
                    { title: 'Slide', value: 'slide' },
                ],
            },
            initialValue: 'fade',
        },
    ],
    preview: {
        select: {
            slides: 'slides',
        },
        prepare(selection: any) {
            const slideCount = selection.slides?.length || 0;
            return {
                title: `Slideshow`,
                subtitle: `${slideCount} slide${slideCount !== 1 ? 's' : ''}`,
            };
        },
    },
};

// Individual Slide Item
export const slideItem = {
    name: 'slideItem',
    title: 'Slide',
    type: 'object',
    fields: [
        {
            name: 'image',
            title: 'Background Image (Desktop)',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'imageMobile',
            title: 'Background Image (Mobile)',
            type: 'image',
            options: { hotspot: true },
            description: 'Optional. Uses desktop image if not provided.',
        },
        {
            name: 'overlayOpacity',
            title: 'Overlay Opacity (%)',
            type: 'number',
            initialValue: 0,
            validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
            name: 'subheading',
            title: 'Subheading',
            type: 'string',
        },
        {
            name: 'heading',
            title: 'Heading',
            type: 'text',
            rows: 2,
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
        },
        {
            name: 'primaryButton',
            title: 'Primary Button',
            type: 'object',
            fields: [
                { name: 'label', title: 'Label', type: 'string' },
                { name: 'link', title: 'Link', type: 'string' },
                { name: 'outline', title: 'Outline Style', type: 'boolean', initialValue: false },
            ],
        },
        {
            name: 'secondaryButton',
            title: 'Secondary Button',
            type: 'object',
            fields: [
                { name: 'label', title: 'Label', type: 'string' },
                { name: 'link', title: 'Link', type: 'string' },
                { name: 'outline', title: 'Outline Style', type: 'boolean', initialValue: true },
            ],
        },
        {
            name: 'contentPosition',
            title: 'Content Position',
            type: 'string',
            options: {
                list: [
                    { title: 'Top Left', value: 'top-left' },
                    { title: 'Top Center', value: 'top-center' },
                    { title: 'Top Right', value: 'top-right' },
                    { title: 'Middle Left', value: 'middle-left' },
                    { title: 'Middle Center', value: 'middle-center' },
                    { title: 'Middle Right', value: 'middle-right' },
                    { title: 'Bottom Left', value: 'bottom-left' },
                    { title: 'Bottom Center', value: 'bottom-center' },
                    { title: 'Bottom Right', value: 'bottom-right' },
                ],
            },
            initialValue: 'middle-left',
        },
        {
            name: 'contentAlignment',
            title: 'Content Alignment',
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
    ],
    preview: {
        select: {
            title: 'heading',
            media: 'image',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Slide',
                media: selection.media,
            };
        },
    },
};
