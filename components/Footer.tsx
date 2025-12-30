'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Mail, MapPin, Phone, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import styles from './Footer.module.css';

import { urlFor } from '@/lib/sanity';

interface FooterLink {
    title: string;
    url: string;
}

interface FooterSection {
    title: string;
    links: FooterLink[];
}

interface FooterProps {
    settings?: {
        logo?: any;
        siteName?: string;
        footerLinks?: FooterSection[];
        footerBlocks?: {
            _key?: string;
            title?: string;
            links?: { _key?: string; title?: string; url?: string; page?: { slug?: { current?: string } } }[];
        }[];
        footerCopyright?: string;
        footerDescription?: string;
        contactInfo?: {
            address?: string;
            phone?: string;
            email?: string;
        };
        socialLinks?: {
            facebook?: string;
            instagram?: string;
            twitter?: string;
            youtube?: string;
        };
    };
}

export default function Footer({ settings }: FooterProps) {
    const [openSection, setOpenSection] = useState<string | null>(null);
    const [email, setEmail] = useState('');

    // Use footerBlocks from Sanity navigation, or footerLinks, or defaults
    const footerSections = settings?.footerBlocks?.map(block => ({
        title: block.title || '',
        links: block.links?.map(link => ({
            title: link.title || '',
            url: link.url || link.page?.slug?.current || '#',
        })) || [],
    })) || settings?.footerLinks || [
            {
                title: 'Shop',
                links: [
                    { title: 'New Arrivals', url: '/shop/new' },
                    { title: 'Best Sellers', url: '/shop/best-sellers' },
                    { title: "Women's", url: '/shop/women' },
                    { title: "Men's", url: '/shop/men' },
                    { title: 'Accessories', url: '/shop/accessories' },
                ],
            },
            {
                title: 'Help',
                links: [
                    { title: 'Customer Service', url: '/customer-service' },
                    { title: 'Track Order', url: '/track-order' },
                    { title: 'Returns & Exchanges', url: '/returns' },
                    { title: 'Shipping', url: '/shipping' },
                    { title: 'FAQs', url: '/faq' },
                ],
            },
            {
                title: 'About',
                links: [
                    { title: 'Our Story', url: '/about' },
                    { title: 'Careers', url: '/careers' },
                    { title: 'Press', url: '/press' },
                    { title: 'Sustainability', url: '/sustainability' },
                ],
            },
        ];
    const toggleSection = (title: string) => {
        setOpenSection(openSection === title ? null : title);
    };

    const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle newsletter signup
        console.log('Newsletter signup:', email);
        setEmail('');
    };

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                {/* Newsletter Section */}
                <div className={styles.newsletter}>
                    <div className={styles.newsletterContent}>
                        <h3 className={styles.newsletterTitle}>Join Our Newsletter</h3>
                        <p className={styles.newsletterDescription}>
                            Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
                        </p>
                        <form className={styles.newsletterForm} onSubmit={handleNewsletterSubmit}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={styles.newsletterInput}
                                required
                            />
                            <button type="submit" className={styles.newsletterButton}>
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Main Footer Content */}
                <div className={styles.mainContent}>
                    {/* Store Info */}
                    <div className={styles.storeInfo}>
                        <Link href="/" className={styles.logo}>
                            {settings?.logo ? (
                                <Image
                                    src={urlFor(settings.logo).width(150).url()}
                                    alt={settings.siteName || 'Glozin'}
                                    width={120}
                                    height={40}
                                    className={styles.logoImage}
                                />
                            ) : (
                                settings?.siteName || 'Glozin'
                            )}
                        </Link>
                        <p className={styles.storeDescription}>
                            Discover premium products curated just for you. Quality meets style in every piece.
                        </p>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <MapPin size={18} />
                                <span>{settings?.contactInfo?.address || '123 Fashion Street, NY 10001'}</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Phone size={18} />
                                <span>{settings?.contactInfo?.phone || '(123) 456-7890'}</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Mail size={18} />
                                <span>{settings?.contactInfo?.email || 'hello@glozin.com'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerSections.map((section) => (
                        <div key={section.title} className={styles.linkSection}>
                            <button
                                className={styles.sectionHeader}
                                onClick={() => toggleSection(section.title)}
                                aria-expanded={openSection === section.title}
                            >
                                <span className={styles.sectionTitle}>{section.title}</span>
                                <ChevronDown
                                    size={16}
                                    className={`${styles.chevron} ${openSection === section.title ? styles.chevronOpen : ''}`}
                                />
                            </button>
                            <ul
                                className={`${styles.linkList} ${openSection === section.title ? styles.linkListOpen : ''}`}
                            >
                                {section.links.map((link) => (
                                    <li key={link.title}>
                                        <Link href={link.url} className={styles.link}>
                                            {link.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Social Icons */}
                <div className={styles.social}>
                    <span className={styles.socialTitle}>Follow Us</span>
                    <div className={styles.socialIcons}>
                        <a href={settings?.socialLinks?.facebook || "https://facebook.com"} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <Facebook size={20} />
                        </a>
                        <a href={settings?.socialLinks?.instagram || "https://instagram.com"} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram size={20} />
                        </a>
                        <a href={settings?.socialLinks?.twitter || "https://twitter.com"} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            <Twitter size={20} />
                        </a>
                        <a href={settings?.socialLinks?.youtube || "https://youtube.com"} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                            <Youtube size={20} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className={styles.bottomBar}>
                <div className="container">
                    <div className={styles.bottomContent}>
                        <p className={styles.copyright}>
                            © {new Date().getFullYear()} Glozin. All rights reserved.
                        </p>
                        <div className={styles.bottomLinks}>
                            <Link href="/privacy-policy">Privacy Policy</Link>
                            <Link href="/terms">Terms of Service</Link>
                            <Link href="/cookies">Cookie Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
