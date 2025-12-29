import { Package } from 'lucide-react';

export const mainProductSection = {
    name: 'mainProductSection',
    title: 'Main Product',
    type: 'object',
    icon: Package,
    fields: [
        {
            name: 'product',
            title: 'Product Reference',
            type: 'object',
            fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'vendor', title: 'Vendor', type: 'string' },
                { name: 'price', title: 'Price', type: 'string' },
                { name: 'comparePrice', title: 'Compare at Price', type: 'string' },
                { name: 'description', title: 'Description', type: 'text' },
                { name: 'images', title: 'Images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
                {
                    name: 'variants',
                    title: 'Variants',
                    type: 'array',
                    of: [
                        {
                            type: 'object',
                            fields: [
                                { name: 'name', title: 'Variant Name', type: 'string' },
                                { name: 'options', title: 'Options', type: 'array', of: [{ type: 'string' }] },
                            ]
                        }
                    ]
                }
            ]
        },
        {
            name: 'layout',
            title: 'Layout Settings',
            type: 'object',
            fields: [
                {
                    name: 'desktopLayout',
                    title: 'Desktop Layout',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Thumbnail Left', value: 'thumbnail_left' },
                            { title: 'Thumbnail Right', value: 'thumbnail_right' },
                            { title: 'Thumbnail Bottom', value: 'thumbnail_bottom' },
                            { title: 'Stacked', value: 'stacked' },
                        ]
                    },
                    initialValue: 'thumbnail_left'
                },
                { name: 'enableSticky', title: 'Enable Sticky Content', type: 'boolean', initialValue: true },
            ]
        },
        {
            name: 'blocks',
            title: 'Content Blocks',
            type: 'array',
            of: [
                { type: 'object', name: 'titleBlock', title: 'Title', fields: [{ name: 'showVendor', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'priceBlock', title: 'Price', fields: [{ name: 'showComparePrice', title: 'Show Compare Price', type: 'boolean', initialValue: true }] },
                {
                    type: 'object',
                    name: 'variantPickerBlock',
                    title: 'Variant Picker',
                    fields: [
                        {
                            name: 'pickerType',
                            title: 'Picker Type',
                            type: 'string',
                            options: { list: [{ title: 'Button', value: 'button' }, { title: 'Dropdown', value: 'dropdown' }] },
                            initialValue: 'button'
                        }
                    ]
                },
                { type: 'object', name: 'buyButtonsBlock', title: 'Buy Buttons', fields: [{ name: 'showDynamicCheckout', title: 'Show Dynamic Checkout', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'descriptionBlock', title: 'Description', fields: [{ name: 'collapsible', title: 'Collapsible', type: 'boolean', initialValue: false }] },
                { type: 'object', name: 'metaBlock', title: 'Product Meta', fields: [{ name: 'showSku', title: 'Show SKU', type: 'boolean', initialValue: true }] },
            ]
        }
    ],
    preview: {
        select: {
            title: 'product.title',
            media: 'product.images.0',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Main Product',
                media: selection.media,
            };
        },
    },
};
