import { ShoppingCart } from 'lucide-react';

export const mainCartSection = {
    name: 'mainCartSection',
    title: 'Main Cart',
    type: 'object',
    icon: ShoppingCart,
    fields: [
        {
            name: 'settings',
            title: 'Settings',
            type: 'object',
            fields: [
                { name: 'showVendor', title: 'Show Vendor', type: 'boolean', initialValue: true },
                { name: 'showCartNote', title: 'Show Cart Note', type: 'boolean', initialValue: true },
                {
                    name: 'sectionWidth',
                    title: 'Section Width',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Container', value: 'container' },
                            { title: 'Fluid Container', value: 'fluid_container' },
                            { title: 'Full Width', value: 'full_width' },
                        ]
                    },
                    initialValue: 'container'
                }
            ]
        }
    ],
    preview: {
        prepare() {
            return {
                title: 'Main Cart Items',
            };
        },
    },
};
