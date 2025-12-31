import { ColorSchemeInput } from '../components/ColorSchemeInput';

export const themeSettings = {
    name: 'themeSettings',
    title: 'Theme Settings',
    type: 'document',
    groups: [
        { name: 'features', title: 'Global Features' },
        { name: 'policies', title: 'Policies & Info' },
        { name: 'logoFavicon', title: 'Logo and Favicon' },
        { name: 'layout', title: 'Layout' },
        { name: 'section', title: 'Section' },
        { name: 'typography', title: 'Typography' },
        { name: 'colors', title: 'Colors' },
        { name: 'productCard', title: 'Product Cards' },
        { name: 'cart', title: 'Cart' },
        { name: 'badges', title: 'Badges' },
        { name: 'social', title: 'Social Media' },
        { name: 'animation', title: 'Animation' },
        { name: 'advanced', title: 'Advanced' },
    ],
    fields: [
        // --- Global Features ---
        {
            name: 'showPromoBanner',
            title: 'Show Promo Banner',
            type: 'boolean',
            group: 'features',
            initialValue: true,
            description: 'Display the promotional announcement bar at the top of the site',
        },
        {
            name: 'promoBannerText',
            title: 'Promo Banner Text',
            type: 'string',
            group: 'features',
            hidden: ({ parent }: any) => !parent?.showPromoBanner,
        },
        {
            name: 'promoBannerLink',
            title: 'Promo Banner Link',
            type: 'string',
            group: 'features',
            hidden: ({ parent }: any) => !parent?.showPromoBanner,
        },
        {
            name: 'enableQuickView',
            title: 'Enable Quick View',
            type: 'boolean',
            group: 'features',
            initialValue: true,
            description: 'Allow quick product preview without navigating to product page',
        },
        {
            name: 'enableWishlist',
            title: 'Enable Wishlist',
            type: 'boolean',
            group: 'features',
            initialValue: true,
            description: 'Allow users to save products to a wishlist',
        },
        {
            name: 'enableCompare',
            title: 'Enable Product Compare',
            type: 'boolean',
            group: 'features',
            initialValue: false,
            description: 'Allow users to compare multiple products',
        },
        {
            name: 'enableRecentlyViewed',
            title: 'Enable Recently Viewed Products',
            type: 'boolean',
            group: 'features',
            initialValue: true,
        },
        // --- Policies & Info (for Product Page) ---
        {
            name: 'shippingAndReturns',
            title: 'Shipping and Returns',
            type: 'array',
            group: 'policies',
            of: [{ type: 'block' }],
            description: 'Content displayed in the Shipping and Returns collapsible on product pages',
        },
        {
            name: 'returnPolicies',
            title: 'Return Policies',
            type: 'array',
            group: 'policies',
            of: [{ type: 'block' }],
            description: 'Content displayed in the Return Policies collapsible on product pages',
        },
        // ... (previous fields) ...
        // ... (previous fields) ...

        // --- Badges ---
        {
            name: 'badgeRoundedCorner',
            title: 'Rounded corner (px)',
            type: 'number',
            group: 'badges',
            initialValue: 15,
        },
        // Sale Badge
        {
            name: 'showSaleBadge',
            title: 'Show sale badge',
            type: 'boolean',
            group: 'badges',
            initialValue: true,
        },
        {
            name: 'saleBadgeColor',
            title: 'Sale Badge Text Color',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showSaleBadge,
        },
        {
            name: 'saleBadgeBg',
            title: 'Sale Badge Background',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showSaleBadge,
        },
        {
            name: 'saleBadgeType',
            title: 'Sale badge type',
            type: 'string',
            options: {
                list: [
                    { title: 'None', value: 'none' },
                    { title: 'Text', value: 'text' },
                    { title: 'Percent', value: 'percent' },
                ],
            },
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showSaleBadge,
        },
        // Scrolling Badge
        {
            name: 'scrollingBadgeColor',
            title: 'Scrolling Badge Text Color',
            type: 'string',
            group: 'badges',
        },
        {
            name: 'scrollingBadgeBg',
            title: 'Scrolling Badge Background',
            type: 'string',
            group: 'badges',
        },
        {
            name: 'scrollingBadgeText',
            title: 'Scrolling text',
            type: 'string',
            group: 'badges',
            description: 'Example: Hot Sale [percent_sale] Off',
        },
        // New Badge
        {
            name: 'showNewBadge',
            title: 'Show new badge',
            type: 'boolean',
            group: 'badges',
            initialValue: true,
        },
        {
            name: 'newBadgeColor',
            title: 'New Badge Text Color',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showNewBadge,
        },
        {
            name: 'newBadgeBg',
            title: 'New Badge Background',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showNewBadge,
        },
        {
            name: 'newBadgePeriod',
            title: 'New badge display period (days)',
            type: 'number',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showNewBadge,
            initialValue: 5,
        },
        // Sold Out Badge
        {
            name: 'showSoldOutBadge',
            title: 'Show sold out badge',
            type: 'boolean',
            group: 'badges',
            initialValue: true,
        },
        {
            name: 'soldOutBadgeColor',
            title: 'Sold Out Badge Text Color',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showSoldOutBadge,
        },
        {
            name: 'soldOutBadgeBg',
            title: 'Sold Out Badge Background',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showSoldOutBadge,
        },
        // Pre Order Badge
        {
            name: 'showPreOrderBadge',
            title: 'Show pre order badge',
            type: 'boolean',
            group: 'badges',
            initialValue: true,
        },
        {
            name: 'preOrderBadgeColor',
            title: 'Pre Order Badge Text Color',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showPreOrderBadge,
        },
        {
            name: 'preOrderBadgeBg',
            title: 'Pre Order Badge Background',
            type: 'string',
            group: 'badges',
            hidden: ({ parent }: any) => !parent?.showPreOrderBadge,
        },
        // Custom Badge
        {
            name: 'customBadgeColor',
            title: 'Custom Badge Text Color',
            type: 'string',
            group: 'badges',
        },
        {
            name: 'customBadgeBg',
            title: 'Custom Badge Background',
            type: 'string',
            group: 'badges',
        },

        // --- Social Media ---
        {
            name: 'socialFacebook',
            title: 'Facebook',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialTwitter',
            title: 'X (Twitter)',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialInstagram',
            title: 'Instagram',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialPinterest',
            title: 'Pinterest',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialTiktok',
            title: 'TikTok',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialYoutube',
            title: 'YouTube',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialVimeo',
            title: 'Vimeo',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialLinkedin',
            title: 'LinkedIn',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialWhatsapp',
            title: 'Whatsapp',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialTumblr',
            title: 'Tumblr',
            type: 'url',
            group: 'social',
        },
        {
            name: 'socialSnapchat',
            title: 'Snapchat',
            type: 'url',
            group: 'social',
        },

        // --- Animation ---
        {
            name: 'enableAnimations',
            title: 'Enable Animations',
            type: 'boolean',
            group: 'animation',
            initialValue: true,
        },
        {
            name: 'buttonAnimation',
            title: 'Button Animation',
            type: 'boolean',
            group: 'animation',
            initialValue: true,
        },
        {
            name: 'imageAnimation',
            title: 'Image Animation',
            type: 'boolean',
            group: 'animation',
            initialValue: true,
        },

        // --- Advanced ---
        // --- Logo and Favicon ---
        {
            name: 'favicon',
            title: 'Favicon image',
            type: 'image',
            group: 'logoFavicon',
            description: '32 x 32px .png recommended',
        },
        {
            name: 'logo',
            title: 'Logo',
            type: 'image',
            group: 'logoFavicon',
        },
        {
            name: 'logoTransparent',
            title: 'Logo on transparent header',
            type: 'image',
            group: 'logoFavicon',
        },
        {
            name: 'logoWidthDesktop',
            title: 'Logo width (Desktop)',
            type: 'number',
            group: 'logoFavicon',
            validation: (Rule: any) => Rule.min(50).max(300),
            initialValue: 82,
        },
        {
            name: 'logoWidthMobile',
            title: 'Logo width (Mobile)',
            type: 'number',
            group: 'logoFavicon',
            validation: (Rule: any) => Rule.min(30).max(200),
            initialValue: 82,
        },

        // --- Layout ---
        {
            name: 'pageWidth',
            title: 'Page width (px)',
            type: 'number',
            group: 'layout',
            initialValue: 1170,
        },
        {
            name: 'fluidContainerWidth',
            title: 'Fluid container width (px)',
            type: 'number',
            group: 'layout',
            description: "The Fluid container provides a larger width than the site's default width.",
            initialValue: 1410,
        },
        {
            name: 'enableRoundedCorners',
            title: 'Enable rounded corner style',
            type: 'boolean',
            group: 'layout',
            initialValue: true,
        },
        {
            name: 'roundedCorners',
            title: 'Rounded corners (px)',
            type: 'number',
            group: 'layout',
            hidden: ({ document }: any) => !document?.enableRoundedCorners,
            initialValue: 10,
        },
        {
            name: 'enableRTL',
            title: 'Enable RTL',
            type: 'boolean',
            group: 'layout',
            initialValue: false,
        },
        {
            name: 'rtlLanguages',
            title: 'ISO language code support RTL',
            type: 'text',
            rows: 2,
            group: 'layout',
            description: 'Separate your ISO codes if you want apply to some one languages ar; fa; ku; pa; sd',
            initialValue: 'ar,iw,he,ur,ug',
        },

        // --- Section ---
        {
            name: 'sectionSpacingDesktop',
            title: 'Space between sections on desktop (px)',
            type: 'number',
            group: 'section',
            initialValue: 80,
        },
        {
            name: 'sectionSpacingMobile',
            title: 'Space between sections on mobile (px)',
            type: 'number',
            group: 'section',
            initialValue: 50,
        },

        // --- Typography ---
        {
            name: 'bodyTypography',
            title: 'Body Typography',
            type: 'object',
            group: 'typography',
            fields: [
                {
                    name: 'fontType',
                    title: 'Font type',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Default font', value: 'default' },
                            { title: 'Google font', value: 'google' },
                        ],
                    },
                    initialValue: 'default',
                },
                {
                    name: 'embedCode',
                    title: 'Embed code a font',
                    type: 'text',
                    rows: 3,
                    hidden: ({ parent }: any) => parent?.fontType !== 'google',
                },
                {
                    name: 'googleFontName',
                    title: 'Google font name',
                    type: 'string',
                    hidden: ({ parent }: any) => parent?.fontType !== 'google',
                },
                {
                    name: 'fontSize',
                    title: 'Font-size (px)',
                    type: 'number',
                    initialValue: 15,
                },
                {
                    name: 'fontWeight',
                    title: 'Font weight',
                    type: 'number',
                    options: {
                        list: [
                            { title: '300', value: 300 },
                            { title: '400', value: 400 },
                            { title: '500', value: 500 },
                            { title: '600', value: 600 },
                            { title: '700', value: 700 },
                        ],
                    },
                    initialValue: 400,
                },
            ],
        },
        {
            name: 'headingTypography',
            title: 'Heading Typography',
            type: 'object',
            group: 'typography',
            fields: [
                {
                    name: 'fontType',
                    title: 'Font type',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Default font', value: 'default' },
                            { title: 'Google font', value: 'google' },
                        ],
                    },
                    initialValue: 'default',
                },
                {
                    name: 'embedCode',
                    title: 'Embed code a font',
                    type: 'text',
                    rows: 3,
                    hidden: ({ parent }: any) => parent?.fontType !== 'google',
                },
                {
                    name: 'googleFontName',
                    title: 'Google font name',
                    type: 'string',
                    hidden: ({ parent }: any) => parent?.fontType !== 'google',
                },
                {
                    name: 'fontSizeScale',
                    title: 'Font size scale (%)',
                    type: 'number',
                    initialValue: 100,
                },
                {
                    name: 'fontWeight',
                    title: 'Font weight',
                    type: 'number',
                    options: {
                        list: [
                            { title: '400', value: 400 },
                            { title: '500', value: 500 },
                            { title: '600', value: 600 },
                            { title: '700', value: 700 },
                            { title: '800', value: 800 },
                            { title: '900', value: 900 },
                        ],
                    },
                    initialValue: 600,
                },
                {
                    name: 'subheadingWeight',
                    title: 'Subheading weight',
                    type: 'number',
                    options: {
                        list: [
                            { title: '400', value: 400 },
                            { title: '500', value: 500 },
                            { title: '600', value: 600 },
                        ],
                    },
                    initialValue: 500,
                },
                {
                    name: 'textTransform',
                    title: 'Text transform',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Unset', value: 'unset' },
                            { title: 'Capitalize', value: 'capitalize' },
                            { title: 'Uppercase', value: 'uppercase' },
                            { title: 'Lowercase', value: 'lowercase' },
                        ],
                    },
                    initialValue: 'unset',
                },
                {
                    name: 'letterSpacing',
                    title: 'Letter spacing',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Negative', value: 'negative' },
                            { title: 'Normal', value: 'normal' },
                            { title: 'Positive', value: 'positive' },
                        ],
                    },
                    initialValue: 'negative',
                },
            ],
        },
        {
            name: 'menuTypography',
            title: 'Menu Typography',
            type: 'object',
            group: 'typography',
            fields: [
                {
                    name: 'firstLevelFont',
                    title: 'First level font',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Heading font', value: 'heading' },
                            { title: 'Body font', value: 'body' },
                        ],
                    },
                    initialValue: 'heading',
                },
            ],
        },
        {
            name: 'buttonTypography',
            title: 'Button Typography',
            type: 'object',
            group: 'typography',
            fields: [
                {
                    name: 'font',
                    title: 'Font',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Heading font', value: 'heading' },
                            { title: 'Body font', value: 'body' },
                        ],
                    },
                    initialValue: 'heading',
                },
                {
                    name: 'textTransform',
                    title: 'Text transform',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Unset', value: 'unset' },
                            { title: 'Capitalize', value: 'capitalize' },
                            { title: 'Uppercase', value: 'uppercase' },
                            { title: 'Lowercase', value: 'lowercase' },
                        ],
                    },
                    initialValue: 'unset',
                },
                {
                    name: 'roundedCorner',
                    title: 'Rounded corner (px)',
                    type: 'number',
                    initialValue: 30,
                },
            ],
        },

        // --- Colors ---
        {
            name: 'colorSchemes',
            title: 'Color Schemes',
            type: 'array',
            group: 'colors',
            components: {
                input: ColorSchemeInput,
            },
            of: [
                {
                    type: 'object',
                    name: 'scheme',
                    title: 'Scheme',
                    fields: [
                        { name: 'name', title: 'Scheme Name', type: 'string', initialValue: 'Scheme 1' },

                        // Background
                        { name: 'background', title: 'Background', type: 'color' },
                        { name: 'background_gradient', title: 'Background Gradient', type: 'color' },

                        // General
                        { name: 'primary_color', title: 'Primary Color', type: 'color' },
                        { name: 'text_color', title: 'Text Color', type: 'color' },
                        { name: 'heading_color', title: 'Heading Color', type: 'color' },
                        { name: 'border_color', title: 'Border Color', type: 'color' },

                        // Button Primary
                        { name: 'btn_primary_color', title: 'Primary Button Color', type: 'color' },
                        { name: 'btn_primary_background', title: 'Primary Button Background', type: 'color' },
                        { name: 'btn_primary_gradient', title: 'Primary Button Gradient', type: 'color' },
                        { name: 'btn_primary_hover_color', title: 'Primary Button Hover Color', type: 'color' },
                        { name: 'btn_primary_hover_background', title: 'Primary Button Hover Background', type: 'color' },
                        { name: 'btn_primary_hover_background_gradient', title: 'Primary Button Hover Gradient', type: 'color' },

                        // Outline Button
                        { name: 'btn_outline_color', title: 'Outline Button Color', type: 'color' },
                        { name: 'btn_outline_border_color', title: 'Outline Button Border', type: 'color' },

                        // Button Link
                        { name: 'button_link_color', title: 'Button Link Color', type: 'color' },
                        { name: 'button_link_hover_color', title: 'Button Link Hover Color', type: 'color' },
                    ],
                    preview: {
                        select: {
                            title: 'name',
                            subtitle: 'background',
                        },
                    },
                },
            ],
        },
        {
            name: 'colorSwatches',
            title: 'Color Swatches',
            type: 'array',
            group: 'colors',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', title: 'Color Name', type: 'string' },
                        { name: 'color', title: 'Color Code', type: 'string' },
                        { name: 'image', title: 'Pattern Image', type: 'image' },
                    ],
                },
            ],
        },
        {
            name: 'enableColorSwatches',
            title: 'Enable color swatches',
            type: 'boolean',
            group: 'colors',
            description: 'Enable for quickview and product page',
        },
        {
            name: 'colorLimit',
            title: 'Color limit',
            type: 'string',
            options: {
                list: [
                    { title: 'No limit', value: 'no_limit' },
                    { title: '3', value: '3' },
                    { title: '4', value: '4' },
                    { title: '5', value: '5' },
                ],
            },
            group: 'colors',
            initialValue: 'no_limit',
        },
        {
            name: 'swatchItemType',
            title: 'Swatch item type',
            type: 'string',
            options: {
                list: [
                    { title: 'Variant images', value: 'variant_images' },
                    { title: 'Color', value: 'color' },
                ],
            },
            group: 'colors',
            initialValue: 'variant_images',
        },
        {
            name: 'colorSwatchesTrigger',
            title: 'Color swatches trigger',
            type: 'string',
            group: 'colors',
            description: 'Define the name of color option. Separate by a comma. Eg. Color, Colour, Cor',
            initialValue: 'Color,Colour,Cor',
        },
        {
            name: 'sizeTrigger',
            title: 'Size trigger',
            type: 'string',
            group: 'colors',
            description: 'Define the name of size option. Separate by a comma. Eg. Size, Taglia',
            initialValue: 'Size, Taglia',
        },

        // --- Product Cards ---
        {
            name: 'productCardStyle',
            title: 'Style',
            type: 'string',
            options: {
                list: [
                    { title: 'Standard', value: 'standard' },
                    { title: 'Product actions', value: 'actions' },
                ],
            },
            group: 'productCard',
            initialValue: 'standard',
        },
        {
            name: 'productCardAlignment',
            title: 'Alignment',
            type: 'string',
            options: {
                list: [
                    { title: 'Left', value: 'left' },
                    { title: 'Center', value: 'center' },
                    { title: 'Right', value: 'right' },
                ],
            },
            group: 'productCard',
            initialValue: 'left',
        },
        {
            name: 'productTitleSize',
            title: 'Title size (px)',
            type: 'number',
            group: 'productCard',
            initialValue: 15,
        },
        {
            name: 'productTitleWeight',
            title: 'Title font weight',
            type: 'number',
            options: {
                list: [
                    { title: '400', value: 400 },
                    { title: '500', value: 500 },
                    { title: '600', value: 600 },
                ],
            },
            group: 'productCard',
            initialValue: 400,
        },
        {
            name: 'productTitleTruncate',
            title: 'Truncate product title',
            type: 'string',
            options: {
                list: [
                    { title: 'None', value: 'none' },
                    { title: '1 Line', value: '1' },
                    { title: '2 Lines', value: '2' },
                ],
            },
            group: 'productCard',
            initialValue: 'none',
        },
        {
            name: 'productPriceSize',
            title: 'Price size (px)',
            type: 'number',
            group: 'productCard',
            initialValue: 15,
        },
        {
            name: 'productPriceWeight',
            title: 'Price font weight',
            type: 'number',
            options: {
                list: [
                    { title: '400', value: 400 },
                    { title: '500', value: 500 },
                    { title: '600', value: 600 },
                ],
            },
            group: 'productCard',
            initialValue: 400,
        },
        {
            name: 'productCardAspectRatio',
            title: 'Image Aspect Ratio',
            type: 'string',
            options: {
                list: [
                    { title: 'Square (1:1)', value: 'square' },
                    { title: 'Portrait (2:3)', value: 'portrait' },
                    { title: 'Landscape (4:3)', value: 'landscape' },
                    { title: 'Custom', value: 'custom' },
                ],
            },
            group: 'productCard',
        },
        {
            name: 'productCardCustomRatio',
            title: 'Custom Aspect Ratio',
            type: 'string',
            group: 'productCard',
            hidden: ({ parent }: any) => parent?.productCardAspectRatio !== 'custom',
            description: 'Example: 2:3',
        },
        {
            name: 'productCardHoverEffect',
            title: 'Hover effect',
            type: 'string',
            options: {
                list: [
                    { title: 'Zoom', value: 'zoom' },
                    { title: 'None', value: 'none' },
                ],
            },
            group: 'productCard',
            initialValue: 'zoom',
        },
        {
            name: 'showSecondaryImage',
            title: 'Show secondary image',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showVendor',
            title: 'Show Vendor',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showRating',
            title: 'Show Rating',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showShortDescription',
            title: 'Show short description',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showQuickViewButton',
            title: 'Show quick view',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showAddWishlist',
            title: 'Show add wishlist',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showAddCompare',
            title: 'Show add compare',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showAddCart',
            title: 'Show add cart',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showColorSwatches',
            title: 'Show color swatches',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'showQuantityInput',
            title: 'Show quantity input',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'enableCatalogMode',
            title: 'Enable catalog mode',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'hiddenPrice',
            title: 'Hidden price',
            type: 'boolean',
            group: 'productCard',
        },
        {
            name: 'mobileShowProductActions',
            title: 'Show product actions on mobile',
            type: 'boolean',
            group: 'productCard',
        },

        // --- Cart ---
        {
            name: 'cartType',
            title: 'Cart Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Drawer', value: 'drawer' },
                    { title: 'Page', value: 'page' },
                ],
            },
            group: 'cart',
        },
        {
            name: 'actionAfterAddCart',
            title: 'Action after added cart',
            type: 'string',
            options: {
                list: [
                    { title: 'Open drawer', value: 'open_drawer' },
                    { title: 'Open popup', value: 'open_popup' },
                    { title: 'Redirect to cart', value: 'redirect_cart' },
                ],
            },
            group: 'cart',
            initialValue: 'open_drawer',
        },
        // Free Shipping
        {
            name: 'showFreeShipping',
            title: 'Show free shipping message',
            type: 'boolean',
            group: 'cart',
            description: 'Show on minicart and cart page',
        },
        {
            name: 'freeShippingThreshold',
            title: 'Free shipping minimum amount',
            type: 'number',
            group: 'cart',
            description: 'Use round numbers. Exclude currency, symbols, and letters.',
            initialValue: 200,
        },
        // Countdown
        {
            name: 'showCartCountdown',
            title: 'Show cart count down',
            type: 'boolean',
            group: 'cart',
            description: 'Show on minicart and cart page',
        },
        {
            name: 'cartCountdownDuration',
            title: 'Duration (minutes)',
            type: 'number',
            group: 'cart',
            initialValue: 2,
        },
        // Addons
        {
            name: 'enableCartNote',
            title: 'Enable cart note',
            type: 'boolean',
            group: 'cart',
        },
        {
            name: 'enableDiscountCode',
            title: 'Enable discount code',
            type: 'boolean',
            group: 'cart',
        },
        {
            name: 'enableGiftWrap',
            title: 'Enable gift wrap',
            type: 'boolean',
            group: 'cart',
        },
        {
            name: 'giftWrapProduct',
            title: 'Choose gift wrap product',
            type: 'reference',
            to: [{ type: 'product' }],
            group: 'cart',
            hidden: ({ parent }: any) => !parent?.enableGiftWrap,
        },
        {
            name: 'enableTermsCheckbox',
            title: 'Enable Terms & Conditions Checkbox',
            type: 'boolean',
            group: 'cart',
        },
        {
            name: 'termsConditionsText',
            title: 'Terms & Conditions Text',
            type: 'text',
            group: 'cart',
        },
        // Recommendations
        {
            name: 'cartRecommendationsHeading',
            title: 'Product recommendations Heading',
            type: 'string',
            group: 'cart',
        },
        {
            name: 'minicartRecommendationsType',
            title: 'Minicart type',
            type: 'string',
            options: {
                list: [
                    { title: 'Show beside', value: 'beside' },
                    { title: 'Show bottom', value: 'bottom' },
                ],
            },
            group: 'cart',
            initialValue: 'beside',
        },
        {
            name: 'showRecommendationsOnCartPage',
            title: 'Show on cart page',
            type: 'boolean',
            group: 'cart',
        },
        {
            name: 'productRecommendationsType',
            title: 'Product recommendations type',
            type: 'string',
            options: {
                list: [
                    { title: 'Auto', value: 'auto' },
                    { title: 'Select', value: 'select' },
                ],
            },
            group: 'cart',
            initialValue: 'auto',
        },
        {
            name: 'cartSelectedProducts',
            title: 'Select products',
            type: 'array',
            of: [{ type: 'reference', to: [{ type: 'product' }] }],
            group: 'cart',
            hidden: ({ parent }: any) => parent?.productRecommendationsType !== 'select',
        },
        // Shipping Calculator
        {
            name: 'showShippingCalculator',
            title: 'Show estimate shipping rates',
            type: 'boolean',
            group: 'cart',
        },
        {
            name: 'showDeliveryDays',
            title: 'Show delivery days for estimate shipping',
            type: 'boolean',
            group: 'cart',
        },

        // --- Advanced ---
        {
            name: 'browserTabNotification',
            title: 'Browser Tab Notification',
            type: 'object',
            group: 'advanced',
            fields: [
                { name: 'enabled', title: 'Enable', type: 'boolean', initialValue: true },
                { name: 'firstNotification', title: 'First notification', type: 'string', initialValue: 'Come back!' },
                { name: 'secondaryNotification', title: 'Secondary notification', type: 'string', initialValue: 'Hurry We are selling out Fast!' },
            ],
            description: 'Leave blank to use your original page title',
        },
        {
            name: 'cookiesConsent',
            title: 'Cookies Consent',
            type: 'object',
            group: 'advanced',
            fields: [
                { name: 'enabled', title: 'Enabled', type: 'boolean' },
                { name: 'message', title: 'Message', type: 'text' },
            ],
        },
        {
            name: 'customCss',
            title: 'Custom CSS',
            type: 'text',
            group: 'advanced',
        },
        {
            name: 'preloadPage',
            title: 'Preload Page Animation',
            type: 'boolean',
            group: 'advanced',
        },
        {
            name: 'wishlistEnabled',
            title: 'Enable Wishlist',
            type: 'boolean',
            group: 'advanced',
        },
        {
            name: 'showWishlistMessage',
            title: 'Show add to wishlist message when remove cart item',
            type: 'boolean',
            group: 'advanced',
            hidden: ({ parent }: any) => !parent?.wishlistEnabled,
        },
        {
            name: 'wishlistAction',
            title: 'Action when click added wishlist',
            type: 'string',
            options: {
                list: [
                    { title: 'Remove Wishlist', value: 'remove' },
                    { title: 'Go to the Wishlist Page', value: 'go_to_page' },
                ],
            },
            group: 'advanced',
            hidden: ({ parent }: any) => !parent?.wishlistEnabled,
        },
        {
            name: 'searchBehavior',
            title: 'Search Behavior',
            type: 'string',
            options: {
                list: [
                    { title: 'Popup', value: 'popup' },
                    { title: 'Page', value: 'page' },
                ],
            },
            group: 'advanced',
            initialValue: 'popup',
        },
        {
            name: 'searchResults',
            title: 'Search results',
            type: 'string',
            options: {
                list: [
                    { title: 'All', value: 'all' },
                    { title: 'Products', value: 'products' },
                ],
            },
            group: 'advanced',
            initialValue: 'all',
        },
        {
            name: 'enableSearchSuggestions',
            title: 'Enable search suggestions',
            type: 'boolean',
            group: 'advanced',
        },
        {
            name: 'popularSearchKeywords',
            title: 'Popular search keywords',
            type: 'text',
            group: 'advanced',
            description: 'Recommend Popular searched keywords in your store to customers. For example: t-shirt, dress, jean',
        },
        {
            name: 'collectionSuggestions',
            title: 'Collection suggestions',
            type: 'reference',
            to: [{ type: 'collection' }],
            group: 'advanced',
            description: 'Select a collection to recommend for customers',
        },
        {
            name: 'showSearchPrice',
            title: 'Show price in search',
            type: 'boolean',
            group: 'advanced',
        },
        {
            name: 'purchaseCode',
            title: 'Purchase Code',
            type: 'string',
            group: 'advanced',
        },
        {
            name: 'storeInformation',
            title: 'Store Information',
            type: 'text',
            rows: 3,
            group: 'advanced',
            description: 'Brief description of your store.',
        },
        {
            name: 'currencyFormat',
            title: 'Currency Format',
            type: 'string',
            group: 'advanced',
            description: 'e.g., ${price}',
        },
    ],
};
