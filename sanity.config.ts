import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemas';

const projectId = 'mha47hky';
const dataset = 'production';

export default defineConfig({
    name: 'glozin-studio',
    title: 'Glozin Content Studio',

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
                        S.divider(),
                        S.listItem()
                            .title('Home Page')
                            .child(
                                S.document()
                                    .schemaType('homePage')
                                    .documentId('homePage')
                            ),
                        S.divider(),
                        ...S.documentTypeListItems().filter(
                            (listItem) => !['siteSettings', 'homePage'].includes(listItem.getId() as string)
                        ),
                    ]),
        }),
        visionTool(),
    ],

    schema: {
        types: schemaTypes,
    },
});
