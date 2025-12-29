import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
    heading?: string;
    subheading?: string;
    productCount?: number;
    collectionSlug?: string;
}

// Default products for static display
const defaultProducts = [
    {
        id: 1,
        title: 'Classic Cotton T-Shirt',
        price: 29.99,
        oldPrice: 39.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    },
    {
        id: 2,
        title: 'Premium Denim Jacket',
        price: 89.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
    },
    {
        id: 3,
        title: 'Casual Sneakers',
        price: 79.99,
        category: 'Footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    },
    {
        id: 4,
        title: 'Leather Crossbody Bag',
        price: 59.99,
        oldPrice: 79.99,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
    },
];

export default function ProductGrid({
    heading = 'Best Sellers',
    subheading = 'Shop our most popular items',
    productCount = 4,
}: ProductGridProps) {
    // In production, you would fetch products based on collectionSlug
    const products = defaultProducts.slice(0, productCount);

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.heading}>{heading}</h2>
                    {subheading && <p className={styles.subheading}>{subheading}</p>}
                </div>
                <div className={styles.grid}>
                    {products.map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
