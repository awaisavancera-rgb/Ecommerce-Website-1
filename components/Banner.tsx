import Image from 'next/image';
import Link from 'next/link';
import styles from './Banner.module.css';

interface BannerProps {
    heading?: string;
    text?: string;
    image?: {
        asset: { url: string };
    };
    cta?: {
        text: string;
        link: string;
    };
    layout?: 'image-left' | 'image-right' | 'full-width';
}

export default function Banner({
    heading = 'Summer Collection',
    text = 'Discover our new arrivals and get 20% off on your first order.',
    image,
    cta = { text: 'Shop Now', link: '/shop' },
    layout = 'image-left'
}: BannerProps) {
    const imageUrl = image?.asset?.url || 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800';

    return (
        <section className={`${styles.banner} ${styles[layout]}`}>
            <div className="container">
                <div className={styles.wrapper}>
                    <div className={styles.imageWrapper}>
                        <Image
                            src={imageUrl}
                            alt={heading}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className={styles.image}
                        />
                    </div>
                    <div className={styles.content}>
                        <h2 className={styles.heading}>{heading}</h2>
                        <p className={styles.text}>{text}</p>
                        {cta && (
                            <Link href={cta.link} className={styles.button}>
                                {cta.text}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
