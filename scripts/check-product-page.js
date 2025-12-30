const { createClient } = require('@sanity/client');

const client = createClient({
    projectId: 'mha47hky',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false,
});

async function checkProductPage() {
    const result = await client.fetch('*[_type == "productPage"][0]');
    console.log(JSON.stringify(result, null, 2));
}

checkProductPage();
