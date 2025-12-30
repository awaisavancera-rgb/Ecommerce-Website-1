'use client';

import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface ProductBreadcrumbProps {
    product: any;
    nextProduct?: any;
    prevProduct?: any;
}

export default function ProductBreadcrumb({ product, nextProduct, prevProduct }: ProductBreadcrumbProps) {
    const collection = product.collection;
    const collectionSlug = collection?.slug || 'all';
    const collectionTitle = collection?.title || 'Products';

    return (
        <section className="breadcrumbs color-default gradient fs-small py-20">
            <div className="container">
                <div className="flex gap-20 align-center justify-between">
                    <ul
                        className="breadcrumb-list list-none my-0 px-0 fs-14 flex flex-wrap justify-content-start gap-10"
                        role="navigation"
                        aria-label="breadcrumbs"
                    >
                        <li className="breadcrumb-item dot-between inline-flex align-center light-dark-grey">
                            <Link href="/" className="breadcrumb-link no-underline light-dark-grey hover:text-black">
                                Home
                            </Link>
                        </li>
                        <li className="breadcrumb-item dot-between inline-flex align-center light-dark-grey">
                            <Link href={`/collections/${collectionSlug}`} className="breadcrumb-link no-underline light-dark-grey hover:text-black">
                                {collectionTitle}
                            </Link>
                        </li>
                        <li className="breadcrumb-item dot-between inline-flex align-center breadcrumb-truncate">
                            <span className="breadcrumb-link no-underline heading-color fw-bold" aria-current="page">
                                {product.title}
                            </span>
                        </li>
                    </ul>

                    <div
                        className="next-prev inline-flex gap-custom relative align-center"
                        style={{ '--gap': '15' } as React.CSSProperties}
                    >
                        {prevProduct && (
                            <div className="hover-event lh-1 relative group">
                                <Link
                                    href={`/products/${prevProduct.slug.current}`}
                                    className="nav-pr previous-product lh-1 text-color w-custom h-40 inline-flex light-dark-grey hover:text-black align-center flex-start"
                                    style={{ '--custom-width': '2rem' } as React.CSSProperties}
                                    aria-label="Previous product"
                                >
                                    <svg width="6" height="11" fill="none" viewBox="0 0 6 11">
                                        <path d="M5.5 1L1 5.5L5.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                                <div className="product-item flex gap-10 shadow-lg p-10 rounded-5 absolute z-30 bg-white opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 right-0 top-full mt-10 w-[250px]">
                                    <div className="product-img w-60 h-80 relative rounded-5 overflow-hidden flex-shrink-0">
                                        <Link href={`/products/${prevProduct.slug.current}`}>
                                            {prevProduct.image ? (
                                                <Image
                                                    src={urlFor(prevProduct.image).width(120).url()}
                                                    alt={prevProduct.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100" />
                                            )}
                                        </Link>
                                    </div>
                                    <div className="product-details flex-1 min-w-0">
                                        <Link
                                            href={`/products/${prevProduct.slug.current}`}
                                            className="no-underline heading-color fs-small-1 fw-bold lh-normal block truncate hover:text-primary"
                                        >
                                            {prevProduct.title}
                                        </Link>
                                        <div className="product-item__price mt-5">
                                            <span className="price-item price-item--regular fw-bold">
                                                {prevProduct.price ? `$${prevProduct.price}` : 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Link
                            href={`/collections/${collectionSlug}`}
                            className="nav-back lh-1 text-color hover:text-black"
                            aria-label="Back to collection"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="6" height="6" rx="1" stroke="currentColor" />
                                <rect x="9.5" y="0.5" width="6" height="6" rx="1" stroke="currentColor" />
                                <rect x="0.5" y="9.5" width="6" height="6" rx="1" stroke="currentColor" />
                                <rect x="9.5" y="9.5" width="6" height="6" rx="1" stroke="currentColor" />
                            </svg>
                        </Link>

                        {nextProduct && (
                            <div className="hover-event lh-1 relative group">
                                <Link
                                    href={`/products/${nextProduct.slug.current}`}
                                    className="nav-pr next-product lh-1 text-color w-custom h-40 inline-flex light-dark-grey hover:text-black align-center flex-end"
                                    style={{ '--custom-width': '2rem' } as React.CSSProperties}
                                    aria-label="Next product"
                                >
                                    <svg width="6" height="11" fill="none" viewBox="0 0 6 11">
                                        <path d="M0.5 1L5 5.5L0.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                                <div className="product-item flex gap-10 shadow-lg p-10 rounded-5 absolute z-30 bg-white opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 right-0 top-full mt-10 w-[250px]">
                                    <div className="product-img w-60 h-80 relative rounded-5 overflow-hidden flex-shrink-0">
                                        <Link href={`/products/${nextProduct.slug.current}`}>
                                            {nextProduct.image ? (
                                                <Image
                                                    src={urlFor(nextProduct.image).width(120).url()}
                                                    alt={nextProduct.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100" />
                                            )}
                                        </Link>
                                    </div>
                                    <div className="product-details flex-1 min-w-0">
                                        <Link
                                            href={`/products/${nextProduct.slug.current}`}
                                            className="no-underline heading-color fs-small-1 fw-bold lh-normal block truncate hover:text-primary"
                                        >
                                            {nextProduct.title}
                                        </Link>
                                        <div className="product-item__price mt-5">
                                            <span className="price-item price-item--regular fw-bold">
                                                {nextProduct.price ? `$${nextProduct.price}` : 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
