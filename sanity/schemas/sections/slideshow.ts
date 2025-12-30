// Slideshow Section Schema - Based on Glozin Shopify Theme
import { Play } from 'lucide-react';

export const slideshowSection = {
    name: 'slideshowSection',
    title: 'Slideshow',
    type: 'object',
    icon: Play,
    groups: [
        { name: 'general', title: 'General Layout' },
        { name: 'customHeight', title: 'Custom Height' },
        { name: 'colors', title: 'Colors' },
        { name: 'carousel', title: 'Carousel Settings' },
        { name: 'typography', title: 'Content Typography' },
        { name: 'mobile', title: 'Mobile Options' },
        { name: 'padding', title: 'Section Padding' },
        { name: 'content', title: 'Content' },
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
        // Section 1: General Layout
        {
            name: 'sectionWidth',
            title: 'Section Width',
            type: 'string',
            group: 'general',
            options: {
                list: [
                    { title: 'Default', value: 'default' },
                    { title: 'Fluid Container', value: 'fluid_container' },
                    { title: 'Stretch Width', value: 'stretch_width' },
                    { title: 'Full Width', value: 'full_width' },
                ],
            },
            initialValue: 'default',
        },
        {
            name: 'slideHeight',
            title: 'Slide Height',
            type: 'string',
            group: 'general',
            description: 'For best results, use an image with a 16:9 aspect ratio.',
            options: {
                list: [
                    { title: 'Full Screen', value: 'full_screen' },
                    { title: 'Adapt to First Image', value: 'adapt' },
                    { title: 'Custom', value: 'custom' },
                ],
            },
            initialValue: 'full_screen',
        },
        // Section 2: Custom Height
        {
            name: 'customDesktopHeight',
            title: 'Desktop Height (px)',
            type: 'number',
            group: 'customHeight',
            description: 'Work only when you choose Custom in the Slide height',
            validation: (Rule: any) => Rule.min(300).max(1000),
            hidden: ({ parent }: any) => parent?.slideHeight !== 'custom',
        },
        {
            name: 'customMobileHeight',
            title: 'Mobile Height (px)',
            type: 'number',
            group: 'customHeight',
            description: 'Work only when you choose Custom in the Slide height',
            validation: (Rule: any) => Rule.min(300).max(600),
            hidden: ({ parent }: any) => parent?.slideHeight !== 'custom',
        },
        // Section 3: Colors
        {
            name: 'colorScheme',
            title: 'Color Scheme',
            type: 'string',
            group: 'colors',
            options: {
                list: [
                    { title: 'Scheme 1', value: 'scheme_1' },
                    { title: 'Scheme 2', value: 'scheme_2' },
                    { title: 'Scheme 3', value: 'scheme_3' },
                    { title: 'Scheme 4', value: 'scheme_4' },
                ],
            },
            initialValue: 'scheme_1',
        },
        // Section 4: Carousel Settings
        {
            name: 'slideEffect',
            title: 'Slide Effect',
            type: 'string',
            group: 'carousel',
            options: {
                list: [
                    { title: 'Fade in', value: 'fade' },
                    { title: 'Slide', value: 'slide' },
                ],
                layout: 'radio',
            },
            initialValue: 'fade',
        },
        {
            name: 'revealNextSlide',
            title: 'Reveal Next Slide',
            type: 'boolean',
            group: 'carousel',
            description: 'Display a part of the upcoming slide.',
            initialValue: false,
        },
        {
            name: 'showNextBack',
            title: 'Show Next/Back',
            type: 'boolean',
            group: 'carousel',
            initialValue: true,
        },
        {
            name: 'dot',
            title: 'Dot',
            type: 'string',
            group: 'carousel',
            options: {
                list: [
                    { title: 'Disable', value: 'disable' },
                    { title: 'Show dots', value: 'show' },
                    { title: 'Show dots on mobile', value: 'mobile' },
                ],
            },
            initialValue: 'show',
        },
        {
            name: 'desktopDotsPosition',
            title: 'Desktop Dots Position',
            type: 'string',
            group: 'carousel',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                    { title: 'Right', value: 'right' },
                ],
                layout: 'radio',
            },
            initialValue: 'center',
            hidden: ({ parent }: any) => parent?.dot === 'disable',
        },
        {
            name: 'autoChangeSlides',
            title: 'Auto Change Slides',
            type: 'boolean',
            group: 'carousel',
            initialValue: false,
        },
        {
            name: 'changeSlidesEvery',
            title: 'Change Slides Every (seconds)',
            type: 'number',
            group: 'carousel',
            validation: (Rule: any) => Rule.min(2).max(6),
            hidden: ({ parent }: any) => !parent?.autoChangeSlides,
        },
        // Section 5: Content Typography
        // Subheading
        {
            name: 'subheadingFontSize',
            title: 'Subheading Font Size (px)',
            type: 'number',
            group: 'typography',
            validation: (Rule: any) => Rule.min(12).max(24),
        },
        {
            name: 'subheadingFontWeight',
            title: 'Subheading Font Weight',
            type: 'string',
            group: 'typography',
            options: {
                list: [
                    { title: 'Body weight', value: 'body' },
                    { title: 'Subheading weight', value: 'subheading' },
                    { title: 'Heading weight', value: 'heading' },
                ],
            },
            initialValue: 'body',
        },
        {
            name: 'subheadingSpacingBottom',
            title: 'Subheading Spacing Bottom (px)',
            type: 'number',
            group: 'typography',
            validation: (Rule: any) => Rule.min(0).max(60),
        },
        // Heading
        {
            name: 'headingFontSize',
            title: 'Heading Font Size (px)',
            type: 'number',
            group: 'typography',
            validation: (Rule: any) => Rule.min(20).max(120),
        },
        {
            name: 'headingFontWeight',
            title: 'Heading Font Weight',
            type: 'string',
            group: 'typography',
            options: {
                list: [
                    { title: 'Body weight', value: 'body' },
                    { title: 'Subheading weight', value: 'subheading' },
                    { title: 'Heading weight', value: 'heading' },
                ],
            },
            initialValue: 'heading',
        },
        {
            name: 'headingUppercase',
            title: 'Heading Uppercase',
            type: 'boolean',
            group: 'typography',
            initialValue: false,
        },
        {
            name: 'headingSpacingBottom',
            title: 'Heading Spacing Bottom (px)',
            type: 'number',
            group: 'typography',
            validation: (Rule: any) => Rule.min(0).max(60),
        },
        // Description
        {
            name: 'descriptionFontSize',
            title: 'Description Font Size (px)',
            type: 'number',
            group: 'typography',
            validation: (Rule: any) => Rule.min(12).max(20),
        },
        {
            name: 'descriptionFontWeight',
            title: 'Description Font Weight',
            type: 'string',
            group: 'typography',
            options: {
                list: [
                    { title: 'Body weight', value: 'body' },
                    { title: 'Subheading weight', value: 'subheading' },
                    { title: 'Heading weight', value: 'heading' },
                ],
            },
            initialValue: 'body',
        },
        {
            name: 'descriptionSpacingBottom',
            title: 'Description Spacing Bottom (px)',
            type: 'number',
            group: 'typography',
            validation: (Rule: any) => Rule.min(0).max(60),
        },
        // Section 6: Mobile Options
        {
            name: 'mobileShowContentBelowImage',
            title: 'Show Content Below Image (Mobile)',
            type: 'boolean',
            group: 'mobile',
            initialValue: false,
        },
        // Section 7: Section Padding
        {
            name: 'paddingTop',
            title: 'Padding Top (px)',
            type: 'number',
            group: 'padding',
            validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
            name: 'paddingBottom',
            title: 'Padding Bottom (px)',
            type: 'number',
            group: 'padding',
            validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
            name: 'removeDefaultSpace',
            title: 'Remove Default Space Between Sections',
            type: 'boolean',
            group: 'padding',
            initialValue: false,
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
    groups: [
        { name: 'image', title: 'Image Settings' },
        { name: 'content', title: 'Content' },
        { name: 'settings', title: 'Content Settings' },
        { name: 'box', title: 'Content Box' },
        { name: 'mobile', title: 'Mobile Options' },
    ],
    fields: [
        // Section 1: Image Settings
        {
            name: 'image',
            title: 'Image (Desktop)',
            type: 'image',
            group: 'image',
            options: { hotspot: true },
            description: '1920 x 800px recommended',
        },
        {
            name: 'imageMobile',
            title: 'Mobile Image',
            type: 'image',
            group: 'image',
            options: { hotspot: true },
            description: '600 x 480px recommended',
        },
        {
            name: 'localVideo',
            title: 'Local Video',
            type: 'file',
            group: 'image',
            options: {
                accept: 'video/*',
            },
        },
        {
            name: 'imageOverlayOpacity',
            title: 'Image Overlay Opacity (%)',
            type: 'number',
            group: 'image',
            validation: (Rule: any) => Rule.min(0).max(100),
            initialValue: 0,
        },
        // Section 2: Content
        {
            name: 'sliderEffect',
            title: 'Slider Effect',
            type: 'string',
            group: 'content',
            options: {
                list: [
                    { title: 'FadeIn', value: 'fadeIn' },
                    { title: 'FadeInUp', value: 'fadeInUp' },
                    { title: 'FadeInDown', value: 'fadeInDown' },
                    { title: 'ZoomIn', value: 'zoomIn' },
                    { title: 'ZoomOut', value: 'zoomOut' },
                ],
            },
            initialValue: 'fadeInUp',
        },
        {
            name: 'subheading',
            title: 'Subheading',
            type: 'text',
            group: 'content',
            rows: 2,
            placeholder: 'Enter subheading text.',
        },
        {
            name: 'heading',
            title: 'Heading',
            type: 'text',
            group: 'content',
            rows: 3,
            placeholder: 'Enter heading text (allow HTML like <br>).',
        },
        {
            name: 'description',
            title: 'Description',
            type: 'array',
            group: 'content',
            of: [{ type: 'block' }],
        },
        {
            name: 'firstButtonLabel',
            title: 'First Button Label',
            type: 'string',
            group: 'content',
            description: 'Leave blank to hide the button.',
        },
        {
            name: 'firstButtonLink',
            title: 'First Button Link',
            type: 'url',
            group: 'content',
            validation: (Rule: any) => Rule.uri({
                scheme: ['http', 'https', 'mailto', 'tel', '/'],
                allowRelative: true
            }),
        },
        {
            name: 'firstButtonOutline',
            title: 'Use Outline Button Style (First Button)',
            type: 'boolean',
            group: 'content',
            initialValue: false,
        },
        {
            name: 'secondButtonLabel',
            title: 'Second Button Label',
            type: 'string',
            group: 'content',
        },
        {
            name: 'secondButtonLink',
            title: 'Second Button Link',
            type: 'url',
            group: 'content',
            validation: (Rule: any) => Rule.uri({
                scheme: ['http', 'https', 'mailto', 'tel', '/'],
                allowRelative: true
            }),
        },
        {
            name: 'secondButtonOutline',
            title: 'Use Outline Button Style (Second Button)',
            type: 'boolean',
            group: 'content',
            initialValue: false,
        },
        // Section 3: Content Settings
        {
            name: 'contentAlignment',
            title: 'Content Alignment',
            type: 'string',
            group: 'settings',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                    { title: 'Right', value: 'right' },
                ],
                layout: 'radio',
            },
            initialValue: 'center',
        },
        {
            name: 'desktopContentPosition',
            title: 'Desktop Content Position',
            type: 'string',
            group: 'settings',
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
            initialValue: 'middle-center',
        },
        {
            name: 'contentWidth',
            title: 'Content Width',
            type: 'string',
            group: 'settings',
            options: {
                list: [
                    { title: 'Default', value: 'default' },
                    { title: 'Fluid Container', value: 'fluid_container' },
                    { title: 'Full Width', value: 'full_width' },
                ],
            },
            initialValue: 'default',
        },
        {
            name: 'maxWidth',
            title: 'Max Width (%)',
            type: 'number',
            group: 'settings',
            validation: (Rule: any) => Rule.min(40).max(100),
            initialValue: 100,
        },
        {
            name: 'contentPaddingTopBottom',
            title: 'Content Padding Top/Bottom (px)',
            type: 'number',
            group: 'settings',
            validation: (Rule: any) => Rule.min(40).max(120),
        },
        {
            name: 'contentPaddingLeftRight',
            title: 'Content Padding Left/Right (px)',
            type: 'number',
            group: 'settings',
            validation: (Rule: any) => Rule.min(0).max(120),
        },
        // Section 4: Content Box
        {
            name: 'showContentBackground',
            title: 'Show Content Background',
            type: 'boolean',
            group: 'box',
            initialValue: false,
        },
        {
            name: 'contentBackground',
            title: 'Content Background Color',
            type: 'string',
            group: 'box',
            description: 'Hex code (e.g., #FFFFFF)',
            hidden: ({ parent }: any) => !parent?.showContentBackground,
        },
        {
            name: 'contentOpacity',
            title: 'Content Opacity (%)',
            type: 'number',
            group: 'box',
            validation: (Rule: any) => Rule.min(10).max(100),
            hidden: ({ parent }: any) => !parent?.showContentBackground,
        },
        // Section 5: Mobile Options
        {
            name: 'mobileContentAlignment',
            title: 'Mobile Content Alignment',
            type: 'string',
            group: 'mobile',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                    { title: 'Right', value: 'right' },
                ],
                layout: 'radio',
            },
            initialValue: 'center',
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
