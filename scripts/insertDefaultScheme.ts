/**
 * Sanity Mutation Script: Insert Default Color Scheme
 * 
 * Run this script using: npx sanity exec scripts/insertDefaultScheme.ts --with-user-token
 * Or copy the mutation into Sanity Vision tool
 */

import { createClient } from '@sanity/client';

const client = createClient({
    projectId: 'mha47hky',
    dataset: 'production',
    useCdn: false,
    apiVersion: '2024-01-01',
    token: process.env.SANITY_AUTH_TOKEN, // Set this in your environment or replace with your token
});

// Helper function to create a color object
const color = (hex: string | null) => {
    if (!hex) return null;
    return {
        _type: 'color',
        hex: hex,
        alpha: 1,
    };
};

// The Default Scheme data
const defaultScheme = {
    _type: 'scheme',
    _key: 'default_scheme_1',
    name: 'Default Scheme',

    // Background
    background: color('#FFFFFF'),
    background_gradient: null,

    // General
    primary_color: color('#D0473E'),
    text_color: color('#444444'),
    heading_color: color('#111111'),
    border_color: color('#EBEBEB'),

    // Button Primary
    btn_primary_color: color('#FFFFFF'),
    btn_primary_background: color('#111111'),
    btn_primary_gradient: null,

    // Button Primary Hover
    btn_primary_hover_color: color('#FFFFFF'),
    btn_primary_hover_background: color('#000000'),
    btn_primary_hover_background_gradient: null,

    // Outline Button
    btn_outline_color: color('#111111'),
    btn_outline_border_color: color('#111111'),

    // Button Link
    button_link_color: color('#111111'),
    button_link_hover_color: color('#111111'),
};

async function insertDefaultScheme() {
    try {
        // First, check if themeSettings document exists
        const existingDoc = await client.fetch(`*[_type == "themeSettings" && _id == "themeSettings"][0]`);

        if (!existingDoc) {
            console.log('Creating new themeSettings document with default scheme...');
            await client.createOrReplace({
                _id: 'themeSettings',
                _type: 'themeSettings',
                colorSchemes: [defaultScheme],
            });
        } else {
            console.log('Appending default scheme to existing themeSettings...');
            await client
                .patch('themeSettings')
                .setIfMissing({ colorSchemes: [] })
                .append('colorSchemes', [defaultScheme])
                .commit();
        }

        console.log('✅ Successfully inserted Default Scheme!');
    } catch (error) {
        console.error('Error inserting scheme:', error);
    }
}

insertDefaultScheme();
