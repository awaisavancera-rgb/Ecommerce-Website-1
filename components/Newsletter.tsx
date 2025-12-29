'use client';

import { useState } from 'react';
import styles from './Newsletter.module.css';

interface NewsletterProps {
    heading?: string;
    description?: string;
    buttonText?: string;
    placeholder?: string;
}

export default function Newsletter({
    heading = 'Stay in the Loop',
    description = 'Subscribe to our newsletter for exclusive offers, style tips, and new arrivals.',
    buttonText = 'Subscribe',
    placeholder = 'Enter your email',
}: NewsletterProps) {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle newsletter signup
        console.log('Newsletter signup:', email);
        setSubmitted(true);
        setEmail('');
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section className={styles.newsletter}>
            <div className="container">
                <div className={styles.wrapper}>
                    <div className={styles.content}>
                        <h2 className={styles.heading}>{heading}</h2>
                        <p className={styles.description}>{description}</p>
                    </div>
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder={placeholder}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={styles.input}
                            required
                        />
                        <button type="submit" className={styles.button} disabled={submitted}>
                            {submitted ? 'Thank you!' : buttonText}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
