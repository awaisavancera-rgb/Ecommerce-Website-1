'use client';

import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface ProductBreadcrumbProps {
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
    const collectionSlug = product.collection?.slug || 'all';

    return (
        <section className="breadcrumbs color-default gradien fs-small py-20">
            <div className="container">
                <div className="flex gap-10 align-center justify-between">
                    <ul
                        className="breadcrumb-list list-none my-0 px-0 fs-small-1 flex flex-wrap justify-content-start"
                        role="navigation"
                        aria-label="breadcrumbs"
                    >
                        <li className="breadcrumb-item dot-between inline-flex align-center light-dark-grey">
                            <Link href="/" className="breadcrumb-link no-underline light-dark-grey">
                                Home
                            </Link>
                        </li>
                        <li className="breadcrumb-item dot-between inline-flex align-center breadcrumb-truncate">
                            <span className="breadcrumb-link no-underline heading-color" aria-current="page">
                                {product.title}
                            </span>
                        </li>
                    </ul>

                    <div
                        className="next-prev inline-flex gap-custom relative align-center"
                        style={{ '--gap': '7' } as React.CSSProperties}
                    >
                        {prevProduct && (
                            <div className="hover-event lh-1">
                                <Link
                                    href={`/products/${prevProduct.slug.current}`}
                                    className="nav-pr previous-product lh-1 text-color w-custom h-40 inline-flex light-dark-grey hover-heading-color align-center flex-start"
                                    style={{ '--custom-width': '2rem' } as React.CSSProperties}
                                    aria-label="Previous product"
                                >
                                    <svg width="6" height="11" fill="none" viewBox="0 0 6 11">
                                        <use href="#icon-back"></use>
                                    </svg>
                                </Link>
                                <div className="product-item flex gap-10 shadow p-10 rounded-5 absolute z-3 bg-white invisible transition-short right-0">
                                    <div className="product-img w-custom rounded-5 overflow-hidden" style={{ '--custom-width': '5rem' } as React.CSSProperties}>
                                        <Link href={`/products/${prevProduct.slug.current}`}>
                                            {prevProduct.image ? (
                                                <Image
                                                    src={urlFor(prevProduct.image).width(100).url()}
                                                    alt={prevProduct.title}
                                                    width={50}
                                                    height={50}
                                                    className="rounded-5"
                                                />
                                            ) : (
                                                <div className="rounded-5 bg-grey" style={{ width: 50, height: 50 }} />
                                            )}
                                        </Link>
                                    </div>
                                    <div className="product-details flex-1">
                                        <Link
                                            href={`/products/${prevProduct.slug.current}`}
                                            className="no-underline heading-color fs-small-1 subheading_weight lh-normal"
                                        >
                                            {prevProduct.title}
                                        </Link>
                                        <div className="product-item__price flex gap-custom lh-normal" style={{ '--gap': '3' } as React.CSSProperties}>
                                            <div className="card-product-price">
                                                <div className="price price-regular">
                                                    <span className="price-item price-item--regular">
                                                        {prevProduct.price ? `$${prevProduct.price}` : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Link
                            href={`/collections/${collectionSlug}`}
                            className="nav-back lh-1 text-color tooltip relative"
                            aria-label="Back to collection"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.8019 7.43638H10.7669C9.27167 7.43638 8.54639 6.76644 8.54639 5.40422V2.03217C8.54639 0.669945 9.27167 0 10.7669 0H13.7684C15.2636 0 15.9889 0.669945 15.9889 2.03217V5.41539C15.9889 6.07416 15.8215 6.56546 15.4756 6.90043C15.1074 7.2689 14.5718 7.43638 13.8019 7.43638ZM10.7669 1.11657C9.77379 1.11657 9.66221 1.40688 9.66221 2.03217V5.40422C9.66221 6.04067 9.76263 6.31981 10.7669 6.31981H13.7684C14.2482 6.33098 14.5495 6.25282 14.6946 6.10766C14.8173 5.98484 14.8731 5.75036 14.8731 5.41539V2.03217C14.8731 1.40688 14.7615 1.11657 13.7684 1.11657H10.7669Z" fill="currentColor" />
                                <path d="M13.7794 16.0003H10.7779C9.28266 16.0003 8.55737 15.2745 8.55737 13.7783V10.7747C8.55737 9.27851 9.28266 8.55273 10.7779 8.55273H13.7794C15.2746 8.55273 15.9999 9.27851 15.9999 10.7747V13.7783C15.9999 15.2745 15.2746 16.0003 13.7794 16.0003ZM10.7779 9.66931C9.90751 9.66931 9.67319 9.89262 9.67319 10.7747V13.7783C9.67319 14.6492 9.89636 14.8837 10.7779 14.8837H13.7794C14.6498 14.8837 14.8841 14.6604 14.8841 13.7783V10.7747C14.8841 9.90379 14.6609 9.66931 13.7794 9.66931H10.7779Z" fill="currentColor" />
                                <path d="M5.25478 7.43638H2.21975C0.72455 7.43638 -0.000732422 6.76644 -0.000732422 5.40422V2.03217C-0.000732422 0.669945 0.72455 0 2.21975 0H5.2213C6.7165 0 7.44179 0.669945 7.44179 2.03217V5.41539C7.44179 6.07416 7.27441 6.56546 6.92851 6.90043C6.56029 7.2689 6.0247 7.43638 5.25478 7.43638ZM2.21975 1.11657C1.22667 1.11657 1.11509 1.40688 1.11509 2.03217V5.40422C1.11509 6.04067 1.21551 6.31981 2.21975 6.31981H5.2213C5.68995 6.33098 6.00238 6.25282 6.13628 6.10766C6.25902 5.98484 6.31481 5.75036 6.31481 5.41539V2.03217C6.31481 1.40688 6.20323 1.11657 5.21015 1.11657H2.21975Z" fill="currentColor" />
                                <path d="M5.2213 16.0003H2.21975C0.72455 16.0003 -0.000732422 15.2745 -0.000732422 13.7783V10.7747C-0.000732422 9.27851 0.72455 8.55273 2.21975 8.55273H5.2213C6.7165 8.55273 7.44179 9.27851 7.44179 10.7747V13.7783C7.44179 15.2745 6.7165 16.0003 5.2213 16.0003ZM2.21975 9.66931C1.34941 9.66931 1.11509 9.89262 1.11509 10.7747V13.7783C1.11509 14.6492 1.33825 14.8837 2.21975 14.8837H5.2213C6.09164 14.8837 6.32597 14.6604 6.32597 13.7783V10.7747C6.32597 9.90379 6.1028 9.66931 5.2213 9.66931H2.21975Z" fill="currentColor" />
                            </svg>
                            <span className="tooltip-content tool-tip-top invisible hidden block-md rounded-3 absolute pointer-none z-20">
                                Back to collection
                            </span>
                        </Link>

                        {nextProduct && (
                            <div className="hover-event lh-1">
                                <Link
                                    href={`/products/${nextProduct.slug.current}`}
                                    className="nav-pr next-product lh-1 text-color w-custom h-40 inline-flex light-dark-grey hover-heading-color align-center flex-end"
                                    style={{ '--custom-width': '2rem' } as React.CSSProperties}
                                    aria-label="Next product"
                                >
                                    <svg width="6" height="11" fill="none" viewBox="0 0 6 11">
                                        <use href="#icon-next"></use>
                                    </svg>
                                </Link>
                                <div className="product-item flex gap-10 shadow p-10 rounded-5 absolute z-3 bg-white invisible transition-short right-0">
                                    <div className="product-img w-custom rounded-5 overflow-hidden" style={{ '--custom-width': '5rem' } as React.CSSProperties}>
                                        <Link href={`/products/${nextProduct.slug.current}`}>
                                            {nextProduct.image ? (
                                                <Image
                                                    src={urlFor(nextProduct.image).width(100).url()}
                                                    alt={nextProduct.title}
                                                    width={50}
                                                    height={50}
                                                    className="rounded-5"
                                                />
                                            ) : (
                                                <div className="rounded-5 bg-grey" style={{ width: 50, height: 50 }} />
                                            )}
                                        </Link>
                                    </div>
                                    <div className="product-details flex-1">
                                        <Link
                                            href={`/products/${nextProduct.slug.current}`}
                                            className="no-underline heading-color fs-small-1 subheading_weight lh-normal"
                                        >
                                            {nextProduct.title}
                                        </Link>
                                        <div className="product-item__price flex gap-custom lh-normal" style={{ '--gap': '3' } as React.CSSProperties}>
                                            <div className="card-product-price">
                                                <div className="price price-regular">
                                                    <span className="price-item price-item--regular">
                                                        {nextProduct.price ? `$${nextProduct.price}` : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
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
