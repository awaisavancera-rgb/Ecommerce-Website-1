import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './CategoryGrid.module.css';

const categories = [
    {
        id: 1,
        title: "Women's Fashion",
        subtitle: "New Arrivals",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop",
        link: "/shop/women"
    },
    {
        id: 2,
        title: "Men's Collection",
        subtitle: "Summer Sale",
        image: "https://images.unsplash.com/photo-1488161628813-99c974fc5b76?q=80&w=1000&auto=format&fit=crop",
        link: "/shop/men"
    },
    {
        id: 3,
        title: "Accessories",
        subtitle: "Trending Now",
        image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=1000&auto=format&fit=crop",
        link: "/shop/accessories"
    }
];

export default function CategoryGrid() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.grid}>
                    {categories.map((category) => (
                        <div key={category.id} className={styles.card}>
                            <Image
                                src={category.image}
                                alt={category.title}
                                fill
                                className={styles.image}
                            />
                            <div className={styles.content}>
                                <span className={styles.subtitle}>{category.subtitle}</span>
                                <h3 className={styles.title}>{category.title}</h3>
                                <Link href={category.link} className={styles.btn}>
                                    Shop Now <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
