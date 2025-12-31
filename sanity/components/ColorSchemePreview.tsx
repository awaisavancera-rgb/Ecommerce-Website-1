import React from 'react';
import { Flex, Box } from '@sanity/ui';

interface ColorValue {
    _type?: 'color';
    hex: string;
    alpha?: number;
}

interface ColorSchemePreviewProps {
    scheme: {
        background?: ColorValue | string;
        text_color?: ColorValue | string;
        primary_color?: ColorValue | string;
        btn_primary_background?: ColorValue | string;
        btn_outline_border_color?: ColorValue | string;
        [key: string]: ColorValue | string | undefined;
    };
}

// Helper function to extract hex color from ColorValue or string
const getHex = (color: ColorValue | string | undefined): string | undefined => {
    if (!color) return undefined;
    if (typeof color === 'string') return color;
    return color.hex;
};

export const ColorSchemePreview = ({ scheme }: ColorSchemePreviewProps) => {
    const colors = [
        getHex(scheme.background),
        getHex(scheme.text_color),
        getHex(scheme.primary_color),
        getHex(scheme.btn_primary_background),
        getHex(scheme.btn_outline_border_color),
    ].filter(Boolean) as string[];

    // If no colors are defined, show a placeholder or default
    const displayColors = colors.length > 0 ? colors : ['#ffffff', '#000000', '#cccccc'];

    return (
        <Flex gap={2} wrap="wrap" align="center" justify="center" style={{ height: '100%', minHeight: '40px' }}>
            {displayColors.map((color, index) => (
                <Box
                    key={index}
                    style={{
                        backgroundColor: color,
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: '1px solid rgba(0,0,0,0.1)',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                    }}
                    title={color}
                />
            ))}
        </Flex>
    );
};
