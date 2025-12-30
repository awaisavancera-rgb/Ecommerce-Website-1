const { createClient } = require('next-sanity');

const client = createClient({
    projectId: 'mha47hky',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false,
});

async function getProducts() {
    const products = await client.fetch('*[_type == "product"]{title, "slug": slug.current}');
    console.log(JSON.stringify(products, null, 2));
}

getProducts();
