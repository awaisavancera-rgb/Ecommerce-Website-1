import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.subtitle}>New Trend 2024</span>
                    <h1 className={styles.title}>
                        Summer Sale <br /> Stylish
                    </h1>
                    <p className={styles.description}>
                        Limited Time: Online Only! Discover the latest trends and elevate your style with our exclusive collection.
                    </p>
                    <Link href="/shop" className="btn btn-secondary" style={{ color: 'var(--hero-purple)', fontWeight: 'bold' }}>
                        Discover Now <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </Link>
                </div>

                <div className={styles.imageWrapper}>
                    <div className={styles.circle}></div>
                    <Image
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
                        alt="Fashion Model"
                        width={500}
                        height={600}
                        className={styles.image}
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
