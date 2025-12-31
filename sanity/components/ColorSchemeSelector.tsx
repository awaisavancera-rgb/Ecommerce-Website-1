import React, { useCallback } from 'react';
import { ArrayOfObjectsInputProps } from 'sanity';
import { AddIcon } from '@sanity/icons';
import { randomKey } from '@sanity/util/content';
import { Stack, Text } from '@sanity/ui';

// SVG Preview Component
const SchemePreview = ({ colors }: { colors: any }) => {
    const bg = colors?.backgroundColor || '#ffffff';
    const text = colors?.textColor || '#000000';
    const primary = colors?.primaryColor || '#000000';
    const secondary = colors?.secondaryColor || '#cccccc';

    return (
        <div
            className="w-full aspect-[4/3] rounded-lg overflow-hidden border border-gray-200 relative shadow-sm"
            style={{ backgroundColor: bg }}
        >
            {/* Mini Header */}
            <div className="h-4 w-full flex items-center px-2 space-x-1" style={{ borderBottom: `1px solid ${secondary}30` }}>
                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: text, opacity: 0.5 }}></div>
                <div className="h-1.5 w-8 rounded-full" style={{ backgroundColor: text, opacity: 0.2 }}></div>
            </div>

            {/* Mini Body */}
            <div className="p-3 space-y-2">
                {/* Hero-ish area */}
                <div className="flex space-x-2">
                    <div className="w-1/2 space-y-1">
                        <div className="h-2 w-16 rounded-sm" style={{ backgroundColor: primary }}></div>
                        <div className="h-1 w-full rounded-sm" style={{ backgroundColor: text, opacity: 0.6 }}></div>
                        <div className="h-1 w-2/3 rounded-sm" style={{ backgroundColor: text, opacity: 0.6 }}></div>
                        <div className="h-3 w-10 rounded-sm mt-2" style={{ backgroundColor: secondary }}></div>
                    </div>
                    <div className="w-1/2 h-12 rounded-sm opacity-80" style={{ backgroundColor: secondary }}></div>
                </div>

                {/* Grid area */}
                <div className="grid grid-cols-3 gap-1 mt-2">
                    <div className="h-6 rounded-sm" style={{ backgroundColor: secondary, opacity: 0.3 }}></div>
                    <div className="h-6 rounded-sm" style={{ backgroundColor: secondary, opacity: 0.3 }}></div>
                    <div className="h-6 rounded-sm" style={{ backgroundColor: secondary, opacity: 0.3 }}></div>
                </div>
            </div>
        </div>
    );
};

export const ColorSchemeSelector = (props: ArrayOfObjectsInputProps) => {
    const { value = [], onInsert, onItemOpen } = props;

    const handleAddScheme = useCallback(() => {
        onInsert({
            items: [{
                _type: 'scheme',
                _key: randomKey(12),
                name: `Scheme ${value.length + 1}`,
                primaryColor: '#000000',
                secondaryColor: '#cccccc',
                backgroundColor: '#ffffff',
                textColor: '#000000',
            }] as any,
            position: 'after',
            referenceItem: -1,
        });
    }, [onInsert, value.length]);

    return (
        <Stack space={4}>
            {/* Header */}
            <Stack space={2}>
                <Text weight="bold" size={1}>Schemes</Text>
                <Text size={1} muted>Color schemes can be applied to sections throughout your online store.</Text>
            </Stack>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {value.map((scheme: any) => (
                    <div
                        key={scheme._key}
                        onClick={() => onItemOpen(scheme._path)}
                        className="group cursor-pointer relative"
                    >
                        <div className="border border-gray-200 rounded-xl p-2 bg-white hover:border-gray-400 hover:shadow-md transition-all duration-200 group-active:ring-2 group-active:ring-blue-500">
                            {/* Preview */}
                            <SchemePreview colors={scheme} />

                            {/* Palette Pills */}
                            <div className="flex items-center space-x-1 mt-3 px-1">
                                <div className="h-4 w-4 rounded-full border border-gray-100 shadow-sm" style={{ backgroundColor: scheme.primaryColor || '#000' }} title="Primary"></div>
                                <div className="h-4 w-4 rounded-full border border-gray-100 shadow-sm" style={{ backgroundColor: scheme.secondaryColor || '#ccc' }} title="Secondary"></div>
                                <div className="h-4 w-4 rounded-full border border-gray-100 shadow-sm" style={{ backgroundColor: scheme.backgroundColor || '#fff' }} title="Background"></div>
                                <div className="h-4 w-4 rounded-full border border-gray-100 shadow-sm" style={{ backgroundColor: scheme.textColor || '#000' }} title="Text"></div>
                            </div>
                        </div>

                        {/* Label */}
                        <div className="text-center mt-2">
                            <Text size={1} weight="medium">{scheme.name || 'Untitled Scheme'}</Text>
                        </div>
                    </div>
                ))}

                {/* Add Scheme Button */}
                <button
                    onClick={handleAddScheme}
                    className="flex flex-col items-center justify-center h-full min-h-[200px] border-2 border-dashed border-gray-300 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-colors group"
                >
                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center mb-2 group-hover:bg-gray-200">
                        <AddIcon className="text-gray-600" />
                    </div>
                    <Text size={1} weight="medium">Add Scheme</Text>
                </button>
            </div>
        </Stack>
    );
};
