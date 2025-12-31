import React, { useCallback } from 'react';
import { ArrayOfObjectsInputProps, unset, Path } from 'sanity';
import { Button, Card, Grid, Stack, Text, Box, Flex, Menu, MenuButton, MenuItem } from '@sanity/ui';
import { AddIcon, EditIcon, TrashIcon, EllipsisVerticalIcon } from '@sanity/icons';
import { randomKey } from '@sanity/util/content';
import { ColorSchemePreview } from './ColorSchemePreview';

interface ColorValue {
    _type?: 'color';
    hex: string;
    alpha?: number;
}

interface SchemeItem {
    _type: string;
    _key: string;
    name: string;
    background?: ColorValue | string;
    text_color?: ColorValue | string;
    primary_color?: ColorValue | string;
    btn_primary_background?: ColorValue | string;
    btn_outline_border_color?: ColorValue | string;
    [key: string]: ColorValue | string | undefined;
}

interface ArrayMember {
    kind: string;
    key: string;
    open?: boolean;
    item?: {
        value?: SchemeItem;
        path?: Path;
        focused?: boolean;
        open?: boolean;
    };
}

export const ColorSchemeInput = (props: ArrayOfObjectsInputProps) => {
    const { onInsert, onChange, onItemOpen, renderDefault, members } = props;

    const handleAddScheme = useCallback(() => {
        const newKey = randomKey(12);

        // Only set required fields - user will pick colors via color picker
        onInsert({
            items: [{
                _type: 'scheme',
                _key: newKey,
                name: `Scheme ${members.length + 1}`,
            }],
            position: 'after',
            referenceItem: -1,
        });
    }, [onInsert, members.length]);

    const handleRemoveScheme = useCallback((key: string) => {
        const value = props.value || [];
        const index = value.findIndex((item: { _key: string }) => item._key === key);
        if (index !== -1) {
            onChange(unset([index]));
        }
    }, [onChange, props.value]);

    const handleOpenItem = useCallback((path: Path) => {
        onItemOpen(path);
    }, [onItemOpen]);

    // Check if any item is open - if so, render the default input
    const hasOpenItem = members.some((member: ArrayMember) => member.kind === 'item' && member.open);

    if (hasOpenItem) {
        // Render default Sanity input to show the edit dialog
        return renderDefault(props);
    }

    // Helper function to get hex color from color object or string
    const getHex = (color: ColorValue | string | undefined): string => {
        if (!color) return '#f9fafb';
        if (typeof color === 'string') return color;
        return color.hex || '#f9fafb';
    };

    return (
        <Stack space={4}>
            {/* Header */}
            <Stack space={2}>
                <Text weight="bold" size={1}>Schemes</Text>
                <Text size={1} muted>Color schemes can be applied to sections throughout your online store.</Text>
            </Stack>

            {/* Grid */}
            <Grid columns={[1, 2, 3]} gap={3}>
                {members.map((member: ArrayMember) => {
                    if (member.kind !== 'item' || !member.item?.value) return null;
                    const scheme = member.item.value;

                    return (
                        <Card
                            key={member.key}
                            border
                            radius={2}
                            padding={2}
                            style={{ position: 'relative', cursor: 'pointer' }}
                            className={`group hover:shadow-md transition-shadow ${member.item?.focused ? 'ring-2 ring-blue-500' : ''}`}
                            onClick={() => member.item?.path && handleOpenItem(member.item.path)}
                        >
                            <Stack space={3}>
                                {/* Preview Area */}
                                <Card
                                    radius={2}
                                    tone="transparent"
                                    style={{ backgroundColor: getHex(scheme.background), height: '100px', position: 'relative', overflow: 'hidden' }}
                                    border
                                >
                                    <Flex align="center" justify="center" height="fill">
                                        <ColorSchemePreview scheme={scheme} />
                                    </Flex>
                                </Card>

                                {/* Label and Actions */}
                                <Flex align="center" justify="space-between">
                                    <Text size={1} weight="medium" textOverflow="ellipsis">{scheme.name || 'Untitled'}</Text>

                                    <div onClick={(e) => e.stopPropagation()}>
                                        <MenuButton
                                            button={<Button mode="bleed" icon={EllipsisVerticalIcon} fontSize={1} padding={2} />}
                                            id={`menu-${member.key}`}
                                            menu={
                                                <Menu>
                                                    <MenuItem
                                                        text="Edit"
                                                        icon={EditIcon}
                                                        onClick={() => member.item?.path && handleOpenItem(member.item.path)}
                                                    />
                                                    <MenuItem
                                                        text="Remove"
                                                        icon={TrashIcon}
                                                        tone="critical"
                                                        onClick={() => handleRemoveScheme(scheme._key)}
                                                    />
                                                </Menu>
                                            }
                                            popover={{ placement: 'bottom-end' }}
                                        />
                                    </div>
                                </Flex>
                            </Stack>
                        </Card>
                    );
                })}

                {/* Add Scheme Button */}
                <Card
                    border
                    radius={2}
                    padding={0}
                    style={{ borderStyle: 'dashed', cursor: 'pointer', minHeight: '160px' }}
                    onClick={handleAddScheme}
                    tone="transparent"
                    className="hover:bg-gray-50"
                >
                    <Flex align="center" justify="center" direction="column" height="fill" gap={3}>
                        <Box padding={2} style={{ borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.05)' }}>
                            <AddIcon style={{ fontSize: '24px' }} />
                        </Box>
                        <Text size={1} weight="medium">Add Scheme</Text>
                    </Flex>
                </Card>
            </Grid>
        </Stack>
    );
};
