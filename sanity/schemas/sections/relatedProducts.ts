// Related Products Section Schema
import { LayoutGrid } from 'lucide-react';

export const relatedProductsSection = {
    name: 'relatedProductsSection',
    title: 'Related Products',
    type: 'object',
    icon: LayoutGrid,
    fields: [
        {
            name: 'heading',
            title: 'Section Heading',
            type: 'string',
            initialValue: 'You May Also Like',
        },
        {
            name: 'productCount',
            title: 'Number of Products',
            type: 'number',
            initialValue: 4,
            validation: (Rule: any) => Rule.min(2).max(12),
        },
        {
            name: 'columns',
            title: 'Columns (Desktop)',
            type: 'number',
            initialValue: 4,
            options: {
                list: [2, 3, 4, 5, 6],
            },
        },
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare(selection: any) {
            return {
                title: selection.title || 'Related Products',
                subtitle: 'Related Products Section',
            };
        },
    },
};
