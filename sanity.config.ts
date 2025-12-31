import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { presentationTool } from 'sanity/presentation';
import { colorInput } from '@sanity/color-input';
import { schemaTypes } from './sanity/schemas';

import Preview from './sanity/components/Preview';

const projectId = 'mha47hky';
const dataset = 'production';

export default defineConfig({
    name: 'glozin-studio',
    title: 'Glozin Content Studio',
    basePath: '/studio',

    projectId,
    dataset,

    plugins: [
        structureTool({
            structure: (S) =>
                S.list()
                    .title('Content')
                    .items([
                        S.listItem()
                            .title('Site Settings')
                            .child(
                                S.document()
                                    .schemaType('siteSettings')
                                    .documentId('siteSettings')
                            ),
                        S.listItem()
                            .title('Theme Settings')
                            .child(
                                S.document()
                                    .schemaType('themeSettings')
                                    .documentId('themeSettings')
                            ),
                        S.divider(),
                        S.listItem()
                            .title('Home Page')
                            .child(
                                S.document()
                                    .schemaType('homePage')
                                    .documentId('homePage')
                                    .views([
                                        S.view.form(),
                                        S.view.component(Preview).title('Preview'),
                                    ])
                            ),

                        S.listItem()
                            .title('Product Page')
                            .child(
                                S.document()
                                    .schemaType('productPage')
                                    .documentId('productPage')
                                    .views([
                                        S.view.form(),
                                        S.view.component(Preview).title('Preview'),
                                    ])
                            ),
                        S.divider(),
                        ...S.documentTypeListItems().filter(
                            (listItem) => !['siteSettings', 'themeSettings', 'homePage', 'productPage'].includes(listItem.getId() as string)
                        ),
                    ]),
        }),
        visionTool(),
        presentationTool({
            previewUrl: {
                origin: 'http://localhost:3000',
                previewMode: {
                    enable: '/api/draft',
                },
            },
        }),
        colorInput(),
    ],

    schema: {
        types: schemaTypes,
    },
});

