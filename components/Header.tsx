'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Search, User, ShoppingBag, Heart, Menu, X, ChevronDown } from 'lucide-react';
import styles from './Header.module.css';

import { urlFor } from '@/lib/sanity';
import { useCart } from '@/lib/store/useCart';

interface SubMenuItem {
    _key?: string;
    title: string;
    url?: string;
    page?: { slug?: { current?: string } };
}

interface MenuItem {
    _key?: string;
    title: string;
    url?: string;
    page?: { slug?: { current?: string } };
    submenu?: SubMenuItem[];
    items?: SubMenuItem[]; // Sanity structure uses 'items'
    promotionalImage?: string;
    promotionalLink?: string;
}

interface HeaderProps {
    settings?: {
        logo?: any;
        siteName?: string;
        navigation?: MenuItem[];
        enableWishlist?: boolean;
        enableCompare?: boolean;
    };
}

export default function Header({ settings }: HeaderProps) {
    const pathname = usePathname();
    const isHomePage = pathname === '/';
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
    const { getTotalItems, toggleCart } = useCart();
    const [cartCount, setCartCount] = useState(0);

    const menuItems = settings?.navigation || [
        { title: 'Home', url: '/' },
        {
            title: 'Shop',
            url: '/shop',
            submenu: [
                { title: "Women's Fashion", url: '/shop/women' },
                { title: "Men's Collection", url: '/shop/men' },
                { title: 'Accessories', url: '/shop/accessories' },
                { title: 'New Arrivals', url: '/shop/new' },
                { title: 'Sale', url: '/shop/sale' },
            ],
            promotionalImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
            promotionalLink: '/shop',
        },
        {
            title: 'Products',
            url: '/products',
            submenu: [
                { title: 'All Products', url: '/products' },
                { title: 'Best Sellers', url: '/products/best-sellers' },
                { title: 'Featured', url: '/products/featured' },
            ],
        },
        {
            title: 'Pages',
            url: '/pages',
            submenu: [
                { title: 'About Us', url: '/about' },
                { title: 'Contact', url: '/contact' },
                { title: 'FAQ', url: '/faq' },
            ],
        },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setCartCount(getTotalItems());
    }, [getTotalItems]);

    const handleMouseEnter = (title: string) => {
        setActiveSubmenu(title);
    };

    const handleMouseLeave = () => {
        setActiveSubmenu(null);
    };

    return (
        <>
            <header
                className={`
                    ${styles.header} 
                    ${isHomePage ? styles.headerHome : styles.headerPage}
                    ${isScrolled ? styles.headerScrolled : ''}
                `}
            >
                <div className={`container ${styles.headerInner}`}>
                    {/* Mobile Menu Toggle */}
                    <button
                        className={`${styles.mobileMenuToggle} hidden-desktop`}
                        onClick={() => setIsMobileMenuOpen(true)}
                        aria-label="Open Menu"
                    >
                        <Menu size={24} />
                    </button>

                    {/* Logo */}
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

                    {/* Desktop Navigation */}
                    <nav className={`${styles.nav} hidden-mobile hidden-tablet`}>
                        <ul className={styles.navList}>
                            {menuItems.map((item) => (
                                <li
                                    key={item.title}
                                    className={`${styles.navItem} ${item.submenu ? styles.hasSubmenu : ''}`}
                                    onMouseEnter={() => item.submenu && handleMouseEnter(item.title)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <Link href={item.url || item.page?.slug?.current || '#'} className={styles.navLink}>
                                        {item.title}
                                        {(item.submenu || item.items) && <ChevronDown size={12} className={styles.chevron} />}
                                    </Link>

                                    {/* Dropdown Menu */}
                                    {item.submenu && (
                                        <div
                                            className={`${styles.dropdown} ${activeSubmenu === item.title ? styles.dropdownActive : ''}`}
                                        >
                                            <div className={styles.dropdownContent}>
                                                <div className={styles.dropdownLinks}>
                                                    {(item.submenu || item.items)?.map((subItem) => (
                                                        <Link key={subItem._key || subItem.title} href={subItem.url || subItem.page?.slug?.current || '#'} className={styles.dropdownLink}>
                                                            {subItem.title}
                                                        </Link>
                                                    ))}
                                                </div>
                                                {item.promotionalImage && (
                                                    <div className={styles.dropdownPromo}>
                                                        <Link href={item.promotionalLink || '#'}>
                                                            <Image
                                                                src={item.promotionalImage}
                                                                alt={item.title}
                                                                width={280}
                                                                height={350}
                                                                className={styles.promoImage}
                                                            />
                                                        </Link>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Header Actions */}
                    <div className={styles.actions}>
                        <button className={styles.iconBtn} aria-label="Search">
                            <Search size={22} strokeWidth={1.5} />
                        </button>
                        <button className={`${styles.iconBtn} hidden-mobile`} aria-label="Wishlist">
                            <Heart size={22} strokeWidth={1.5} />
                        </button>
                        <button className={`${styles.iconBtn} hidden-mobile`} aria-label="Account">
                            <User size={22} strokeWidth={1.5} />
                        </button>
                        <button
                            className={styles.iconBtn}
                            aria-label="Cart"
                            onClick={() => toggleCart(true)}
                        >
                            <ShoppingBag size={22} strokeWidth={1.5} />
                            <span className={styles.badge}>{cartCount}</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
                <div className={styles.mobileMenuHeader}>
                    <span className={styles.mobileMenuTitle}>Menu</span>
                    <button
                        className={styles.mobileMenuClose}
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-label="Close Menu"
                    >
                        <X size={20} />
                    </button>
                </div>
                <nav className={styles.mobileNav}>
                    {menuItems.map((item) => (
                        <div key={item.title} className={styles.mobileNavItem}>
                            <Link
                                href={item.url || item.page?.slug?.current || '#'}
                                className={styles.mobileNavLink}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.title}
                            </Link>
                        </div>
                    ))}
                </nav>
                <div className={styles.mobileMenuFooter}>
                    <Link href="/account" className={styles.mobileMenuFooterLink}>
                        <User size={18} />
                        Account
                    </Link>
                    <Link href="/wishlist" className={styles.mobileMenuFooterLink}>
                        <Heart size={18} />
                        Wishlist
                    </Link>
                </div>
            </div>

            {/* Overlay */}
            {isMobileMenuOpen && (
                <div className={styles.overlay} onClick={() => setIsMobileMenuOpen(false)} />
            )}
        </>
    );
}
