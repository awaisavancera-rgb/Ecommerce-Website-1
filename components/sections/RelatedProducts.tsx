import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface RelatedProductsProps {
    heading?: string;
    productCount?: number;
    columns?: number;
    relatedProducts?: any[];
}

export default function RelatedProducts({
    heading = 'You May Also Like',
    productCount = 4,
    columns = 4,
    relatedProducts = []
}: RelatedProductsProps) {

    if (!relatedProducts || relatedProducts.length === 0) {
        return null;
    }

    // Limit products based on productCount setting
    const displayProducts = relatedProducts.slice(0, productCount);

    return (
        <div className="product-recommendations fluid_container mt-60 mb-60">
            <h2 className="h4 product-recommendations-heading heading-letter-spacing mb-30">
                {heading}
            </h2>
            <div
                className="grid product-grid gap row-gap-custom"
                style={{
                    '--col-desktop': columns,
                    '--col-tablet': 3,
                    '--col-number': 2,
                    '--row-gap': '3rem',
                } as React.CSSProperties}
            >
                {displayProducts.map((related: any) => (
                    <div key={related._id} className="grid__item">
                        <div className="product-item">
                            <div className="product-item__image relative overflow-hidden rounded">
                                <Link href={`/products/${related.slug?.current}`} className="product-item__link block">
                                    {related.images?.[0] && (() => {
                                        const img = related.images[0];
                                        const imgSrc = img.image ? img.image : img;
                                        return (
                                            <Image
                                                src={urlFor(imgSrc).url()}
                                                alt={related.title}
                                                width={300}
                                                height={375}
                                                className="product-item__img object-cover w-full"
                                            />
                                        );
                                    })()}
                                </Link>
                            </div>
                            <div className="product-item__info mt-15">
                                <h3 className="product-item__title heading-color fs-normal mb-5">
                                    <Link href={`/products/${related.slug?.current}`} className="product-item__title-link">
                                        {related.title}
                                    </Link>
                                </h3>
                                <div className="product-item__price flex align-center gap-10">
                                    <span className="product-item__price-current heading-color">${related.price}</span>
                                    {related.compareAtPrice && (
                                        <span className="product-item__price-compare text-color line-through">${related.compareAtPrice}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
