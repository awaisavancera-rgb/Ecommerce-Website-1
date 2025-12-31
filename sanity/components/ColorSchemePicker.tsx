import React, { useEffect, useState, useCallback } from 'react';
import { StringInputProps, useClient, set } from 'sanity';
import { Card, Grid, Stack, Text, Flex, Box, Spinner } from '@sanity/ui';
import { CheckmarkIcon } from '@sanity/icons';

interface ColorValue {
    _type?: 'color';
    hex: string;
    alpha?: number;
}

interface ColorScheme {
    _key: string;
    name: string;
    background?: ColorValue | string;
    text_color?: ColorValue | string;
    primary_color?: ColorValue | string;
    btn_primary_background?: ColorValue | string;
    btn_outline_border_color?: ColorValue | string;
}

// Helper function to extract hex color
const getHex = (color: ColorValue | string | undefined): string => {
    if (!color) return '#f9fafb';
    if (typeof color === 'string') return color;
    return color.hex || '#f9fafb';
};

// Mini preview component for color swatches
const ColorSwatches = ({ scheme }: { scheme: ColorScheme }) => {
    const colors = [
        getHex(scheme.background),
        getHex(scheme.text_color),
        getHex(scheme.primary_color),
        getHex(scheme.btn_primary_background),
    ].filter(Boolean);

    return (
        <Flex gap={1} wrap="wrap" align="center" justify="center">
            {colors.map((color, index) => (
                <Box
                    key={index}
                    style={{
                        backgroundColor: color,
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: '1px solid rgba(0,0,0,0.1)',
                    }}
                />
            ))}
        </Flex>
    );
};

export const ColorSchemePicker = (props: StringInputProps) => {
    const { value, onChange } = props;
    const client = useClient({ apiVersion: '2024-01-01' });
    const [schemes, setSchemes] = useState<ColorScheme[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch color schemes from themeSettings
    useEffect(() => {
        const fetchSchemes = async () => {
            try {
                const result = await client.fetch(`
                    *[_type == "themeSettings" && _id == "themeSettings"][0].colorSchemes[]
                `);
                setSchemes(result || []);
            } catch (error) {
                console.error('Error fetching color schemes:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSchemes();
    }, [client]);

    const handleSelect = useCallback((key: string) => {
        onChange(set(key));
    }, [onChange]);

    if (loading) {
        return (
            <Flex align="center" justify="center" padding={4}>
                <Spinner muted />
                <Text size={1} muted style={{ marginLeft: 8 }}>Loading color schemes...</Text>
            </Flex>
        );
    }

    if (schemes.length === 0) {
        return (
            <Card padding={4} tone="caution" border radius={2}>
                <Text size={1}>No color schemes found. Please create schemes in Theme Settings → Colors first.</Text>
            </Card>
        );
    }

    return (
        <Stack space={3}>
            <Text size={1} weight="semibold">Select Color Scheme</Text>
            <Grid columns={[2, 3, 4]} gap={2}>
                {schemes.map((scheme) => {
                    const isSelected = value === scheme._key;
                    return (
                        <Card
                            key={scheme._key}
                            padding={2}
                            radius={2}
                            border
                            tone={isSelected ? 'primary' : 'default'}
                            style={{
                                cursor: 'pointer',
                                position: 'relative',
                                backgroundColor: getHex(scheme.background),
                                minHeight: '80px',
                            }}
                            onClick={() => handleSelect(scheme._key)}
                        >
                            {isSelected && (
                                <Box
                                    style={{
                                        position: 'absolute',
                                        top: 4,
                                        right: 4,
                                        backgroundColor: '#4CAF50',
                                        borderRadius: '50%',
                                        width: 20,
                                        height: 20,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <CheckmarkIcon style={{ color: 'white', fontSize: 12 }} />
                                </Box>
                            )}
                            <Stack space={2}>
                                <ColorSwatches scheme={scheme} />
                                <Box style={{
                                    backgroundColor: 'rgba(255,255,255,0.9)',
                                    padding: '4px 8px',
                                    borderRadius: 4,
                                    textAlign: 'center'
                                }}>
                                    <Text size={0} weight="medium">
                                        {scheme.name || 'Untitled'}
                                    </Text>
                                </Box>
                            </Stack>
                        </Card>
                    );
                })}
            </Grid>
        </Stack>
    );
};
