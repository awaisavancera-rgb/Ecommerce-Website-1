// @ts-nocheck
import { getCliClient } from 'sanity/cli';

const client = getCliClient({
    projectId: 'mha47hky',
    dataset: 'production',
    apiVersion: '2024-01-01'
});

const collections = [
    {
        _type: 'collection',
        title: 'Summer Sale',
        slug: { _type: 'slug', current: 'summer-sale' },
        description: 'Hot deals for the summer season.',
        sortOrder: 'best-selling',
    },
    {
        _type: 'collection',
        title: 'New Arrivals',
        slug: { _type: 'slug', current: 'new-arrivals' },
        description: 'Check out the latest trends.',
        sortOrder: 'created-descending',
    },
    {
        _type: 'collection',
        title: 'Dog Wear',
        slug: { _type: 'slug', current: 'dog-wear' },
        description: 'Stylish and comfortable clothes for your furry friends.',
        sortOrder: 'featured',
    },
];

const products = [
    {
        _type: 'product',
        title: 'Sherpa Dog Vest',
        slug: { _type: 'slug', current: 'sherpa-dog-vest' },
        price: 45,
        compareAtPrice: 60,
        vendor: 'Glozin',
        rating: 4.8,
        reviewCount: 12,
        options: [
            { _key: 'opt1', name: 'Color', values: ['Olive', 'Orange'] },
            { _key: 'opt2', name: 'Size', values: ['S', 'M', 'L'] },
        ],
        variants: [
            { _key: 'v1', title: 'Olive / S', price: 45, sku: 'SDV-OL-S', inventory: 10, options: [{ _key: 'o1', name: 'Color', value: 'Olive' }, { _key: 'o2', name: 'Size', value: 'S' }] },
            { _key: 'v2', title: 'Olive / M', price: 45, sku: 'SDV-OL-M', inventory: 5, options: [{ _key: 'o3', name: 'Color', value: 'Olive' }, { _key: 'o4', name: 'Size', value: 'M' }] },
            { _key: 'v3', title: 'Orange / S', price: 45, sku: 'SDV-OR-S', inventory: 8, options: [{ _key: 'o5', name: 'Color', value: 'Orange' }, { _key: 'o6', name: 'Size', value: 'S' }] },
        ],
        badges: ['sale', 'hot'],
    },
    {
        _type: 'product',
        title: 'Waterproof Dog Coat',
        slug: { _type: 'slug', current: 'waterproof-dog-coat' },
        price: 75,
        vendor: 'Glozin',
        rating: 5,
        reviewCount: 5,
        options: [
            { _key: 'opt1', name: 'Color', values: ['Blue', 'Red'] },
            { _key: 'opt2', name: 'Size', values: ['M', 'L', 'XL'] },
        ],
        variants: [
            { _key: 'v1', title: 'Blue / M', price: 75, sku: 'WDC-BL-M', inventory: 20, options: [{ _key: 'o1', name: 'Color', value: 'Blue' }, { _key: 'o2', name: 'Size', value: 'M' }] },
            { _key: 'v2', title: 'Red / L', price: 75, sku: 'WDC-RD-L', inventory: 15, options: [{ _key: 'o3', name: 'Color', value: 'Red' }, { _key: 'o4', name: 'Size', value: 'L' }] },
        ],
        badges: ['new'],
    },
    {
        _type: 'product',
        title: 'Classic Leather Collar',
        slug: { _type: 'slug', current: 'classic-leather-collar' },
        price: 25,
        vendor: 'Glozin',
        rating: 4.5,
        reviewCount: 30,
        options: [
            { _key: 'opt1', name: 'Color', values: ['Brown', 'Black'] },
        ],
        variants: [
            { _key: 'v1', title: 'Brown', price: 25, sku: 'CLC-BR', inventory: 50, options: [{ _key: 'o1', name: 'Color', value: 'Brown' }] },
            { _key: 'v2', title: 'Black', price: 25, sku: 'CLC-BK', inventory: 40, options: [{ _key: 'o2', name: 'Color', value: 'Black' }] },
        ],
    },
    {
        _type: 'product',
        title: 'Reflective Leash',
        slug: { _type: 'slug', current: 'reflective-leash' },
        price: 18,
        vendor: 'Glozin',
        rating: 4.2,
        reviewCount: 8,
        options: [],
        variants: [],
    },
];

const blog = {
    _type: 'blog',
    title: 'Glozin News',
    slug: { _type: 'slug', current: 'glozin-news' },
    description: 'Latest updates and tips for pet owners.',
};

const articles = [
    {
        _type: 'article',
        title: 'Top 5 Tips for Summer Safety',
        slug: { _type: 'slug', current: 'summer-safety-tips' },
        author: 'Jane Doe',
        publishedAt: new Date().toISOString(),
        excerpt: 'Keep your pets safe and cool this summer with these essential tips.',
        tags: ['Safety', 'Summer', 'Dogs'],
    },
    {
        _type: 'article',
        title: 'Choosing the Right Collar',
        slug: { _type: 'slug', current: 'choosing-right-collar' },
        author: 'John Smith',
        publishedAt: new Date().toISOString(),
        excerpt: 'A guide to finding the perfect collar for your dog\'s size and breed.',
        tags: ['Guide', 'Accessories'],
    },
];

async function seed() {
    console.log('Starting seed...');

    // Create Collections
    console.log('Creating collections...');
    const createdCollections = [];
    for (const col of collections) {
        const res = await client.createOrReplace({ _id: `col-${col.slug.current}`, ...col });
        createdCollections.push(res);
        console.log(`Created collection: ${col.title}`);
    }

    // Create Products (and link to collections randomly)
    console.log('Creating products...');
    for (const prod of products) {
        // Link to random collection
        const randomCollection = createdCollections[Math.floor(Math.random() * createdCollections.length)];

        // Note: In a real app, you'd likely have a reference field in product to collection, or vice versa.
        // For now, let's assume we might want to add a reference to the product schema later, 
        // or just rely on manual tagging. But to make them show up, let's add a 'collections' array to product if it existed.
        // Since we didn't explicitly add a 'collections' field to product.ts yet (we added relatedProducts), 
        // let's just create the products. We can manually link them in Studio or add the field.
        // Wait, standard Shopify/Sanity patterns often have a 'store' object or similar. 
        // Let's just create the products for now.

        await client.createOrReplace({ _id: `prod-${prod.slug.current}`, ...prod });
        console.log(`Created product: ${prod.title}`);
    }

    // Create Blog
    console.log('Creating blog...');
    const createdBlog = await client.createOrReplace({ _id: `blog-${blog.slug.current}`, ...blog });
    console.log(`Created blog: ${blog.title}`);

    // Create Articles
    console.log('Creating articles...');
    for (const art of articles) {
        await client.createOrReplace({
            _id: `art-${art.slug.current}`,
            ...art,
            blog: { _type: 'reference', _ref: createdBlog._id }
        });
        console.log(`Created article: ${art.title}`);
    }

    // Create Theme Settings (singleton)
    console.log('Creating theme settings...');
    await client.createOrReplace({
        _id: 'themeSettings',
        _type: 'themeSettings',
        showPromoBanner: false,
        enableQuickView: true,
        enableWishlist: true,
        enableCompare: false,
        enableRecentlyViewed: true,
        shippingAndReturns: [
            {
                _type: 'block',
                _key: 'sr1',
                style: 'normal',
                children: [
                    { _type: 'span', _key: 'sr1a', text: 'We offer fast and reliable shipping for all our clothing items. Orders are processed within ' },
                    { _type: 'span', _key: 'sr1b', text: '1-2 business days', marks: ['strong'] },
                    { _type: 'span', _key: 'sr1c', text: ' and shipped via standard delivery, which typically takes 3-5 business days.' },
                ]
            },
            {
                _type: 'block',
                _key: 'sr2',
                style: 'normal',
                children: [
                    { _type: 'span', _key: 'sr2a', text: 'Express shipping options are also available at checkout for an additional fee, ensuring your fashion essentials arrive even sooner. Enjoy ' },
                    { _type: 'span', _key: 'sr2b', text: 'free shipping', marks: ['strong'] },
                    { _type: 'span', _key: 'sr2c', text: ' on orders ' },
                    { _type: 'span', _key: 'sr2d', text: 'over $150', marks: ['strong'] },
                    { _type: 'span', _key: 'sr2e', text: '. For any questions regarding your order, please contact our customer service team for assistance.' },
                ]
            }
        ],
        returnPolicies: [
            {
                _type: 'block',
                _key: 'rp1',
                style: 'normal',
                children: [
                    { _type: 'span', _key: 'rp1a', text: 'We accept returns within 30 days of purchase. Items must be unworn, unwashed, and in original condition with all tags attached. Refunds will be processed within 5-7 business days after we receive your return.' },
                ]
            }
        ],
    });
    console.log('Created theme settings');

    console.log('Seed completed successfully!');
}

seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
