import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    id: number;
    title: string;
    price: number;
    category: string;
    image: string;
    oldPrice?: number;
}

export default function ProductCard({ id, title, price, category, image, oldPrice }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <div className={styles.imageContainer}>
                    <Link href={`/product/${id}`}>
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className={styles.mainImage}
                        />
                        {/* Placeholder for hover image if available */}
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className={styles.hoverImage}
                        />
                    </Link>
                </div>

                <div className={styles.badges}>
                    {oldPrice && <span className={`${styles.badge} ${styles.sale}`}>Sale</span>}
                    {/* <span className={`${styles.badge} ${styles.new}`}>New</span> */}
                </div>

                <div className={styles.actions}>
                    <button className={styles.actionBtn} aria-label="Add to Wishlist">
                        <Heart size={18} />
                        <span className={styles.tooltip}>Wishlist</span>
                    </button>
                    <button className={styles.actionBtn} aria-label="Quick View">
                        <Eye size={18} />
                        <span className={styles.tooltip}>Quick View</span>
                    </button>
                    <button className={styles.actionBtn} aria-label="Add to Cart">
                        <ShoppingBag size={18} />
                        <span className={styles.tooltip}>Add to Cart</span>
                    </button>
                </div>
            </div>

            <div className={styles.info}>
                <div className={styles.title}>
                    <Link href={`/product/${id}`}>{title}</Link>
                </div>
                <div className={styles.price}>
                    {oldPrice && <span className={styles.originalPrice}>${oldPrice.toFixed(2)}</span>}
                    <span className={oldPrice ? styles.salePrice : ''}>${price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
}
