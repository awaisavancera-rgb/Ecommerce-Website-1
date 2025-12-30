import { Package } from 'lucide-react';

export const mainProductSection = {
    name: 'mainProductSection',
    title: 'Main Product',
    type: 'object',
    icon: Package,
    fields: [
        // Product field removed as it uses the current page product context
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
                { type: 'object', name: 'badgesBlock', title: 'Badges', fields: [{ name: 'showSaleBadge', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'titleBlock', title: 'Title', fields: [{ name: 'showVendor', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'ratingBlock', title: 'Rating & Reviews', fields: [{ name: 'showRating', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'priceBlock', title: 'Price', fields: [{ name: 'showComparePrice', title: 'Show Compare Price', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'shortDescriptionBlock', title: 'Short Description', fields: [{ name: 'showShortDesc', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'deliveryInfoBlock', title: 'Delivery & Return Info', fields: [{ name: 'showDeliveryInfo', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'liveViewBlock', title: 'Live View', fields: [{ name: 'showLiveView', type: 'boolean', initialValue: true }] },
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
                        },
                        { name: 'showSizeGuide', title: 'Show Size Guide', type: 'boolean', initialValue: true }
                    ]
                },
                {
                    type: 'object', name: 'addonsBlock', title: 'Product Addons', fields: [
                        { name: 'showCompareColor', title: 'Show Compare Color', type: 'boolean', initialValue: true },
                        { name: 'showAskQuestion', title: 'Show Ask Question', type: 'boolean', initialValue: true },
                        { name: 'showShare', title: 'Show Share', type: 'boolean', initialValue: true }
                    ]
                },
                { type: 'object', name: 'stockCountdownBlock', title: 'Stock Countdown', fields: [{ name: 'showStockCountdown', type: 'boolean', initialValue: true }] },
                {
                    type: 'object', name: 'buyButtonsBlock', title: 'Buy Buttons', fields: [
                        { name: 'showDynamicCheckout', title: 'Show Dynamic Checkout', type: 'boolean', initialValue: true },
                        { name: 'showWishlist', title: 'Show Wishlist Button', type: 'boolean', initialValue: true },
                        { name: 'showCompare', title: 'Show Compare Button', type: 'boolean', initialValue: true }
                    ]
                },
                {
                    type: 'object', name: 'metaBlock', title: 'Product Meta', fields: [
                        { name: 'showSku', title: 'Show SKU', type: 'boolean', initialValue: true },
                        { name: 'showCollections', title: 'Show Collections', type: 'boolean', initialValue: true }
                    ]
                },
                { type: 'object', name: 'trustBadgeBlock', title: 'Trust Badge', fields: [{ name: 'showTrustBadge', type: 'boolean', initialValue: true }] },
                { type: 'object', name: 'descriptionBlock', title: 'Description & Collapsibles', fields: [{ name: 'collapsible', title: 'Show as Collapsible', type: 'boolean', initialValue: true }] },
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
