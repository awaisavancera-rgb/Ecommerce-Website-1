import Image from 'next/image';
import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

interface Testimonial {
    name: string;
    text: string;
    rating: number;
    image?: {
        asset: { url: string };
    };
}

interface TestimonialsProps {
    heading?: string;
    testimonials?: Testimonial[];
}

// Default testimonials for static display
const defaultTestimonials = [
    {
        name: 'Sarah Johnson',
        text: 'Absolutely love the quality of the products! Fast shipping and excellent customer service. Will definitely shop here again.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
    },
    {
        name: 'Michael Chen',
        text: 'Great selection and amazing prices. The clothes fit perfectly and the materials are top-notch.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
        name: 'Emily Davis',
        text: 'My go-to store for fashion. Always on trend and the quality never disappoints. Highly recommend!',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
];

export default function Testimonials({ heading = 'What Our Customers Say', testimonials }: TestimonialsProps) {
    const displayTestimonials = testimonials && testimonials.length > 0
        ? testimonials.map(t => ({
            name: t.name,
            text: t.text,
            rating: t.rating,
            image: t.image?.asset?.url || defaultTestimonials[0].image,
        }))
        : defaultTestimonials;

    return (
        <section className={styles.section}>
            <div className="container">
                <h2 className={styles.heading}>{heading}</h2>
                <div className={styles.grid}>
                    {displayTestimonials.map((testimonial, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.stars}>
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill={i < testimonial.rating ? 'currentColor' : 'none'}
                                        className={i < testimonial.rating ? styles.starFilled : styles.starEmpty}
                                    />
                                ))}
                            </div>
                            <p className={styles.text}>&ldquo;{testimonial.text}&rdquo;</p>
                            <div className={styles.author}>
                                <div className={styles.avatar}>
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        fill
                                        sizes="48px"
                                        className={styles.avatarImage}
                                    />
                                </div>
                                <span className={styles.name}>{testimonial.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
