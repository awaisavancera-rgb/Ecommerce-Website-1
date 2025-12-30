'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import ProductBreadcrumb from '@/components/ProductBreadcrumb';

interface BreadcrumbProps {
    sectionWidth?: string;
    colorScheme?: string;
    nextPrev?: boolean;
    product?: any;
    nextProduct?: any;
    prevProduct?: any;
}

export default function Breadcrumb({ sectionWidth = 'fluid_container', colorScheme = 'default-color-scheme', nextPrev = false, product, nextProduct, prevProduct }: BreadcrumbProps) {
    if (product) {
        return <ProductBreadcrumb product={product} nextProduct={nextProduct} prevProduct={prevProduct} />;
    }

    const pathname = usePathname();
    const pathSegments = pathname.split('/').filter(segment => segment !== '');

    const breadcrumbs = pathSegments.map((segment, index) => {
        const href = `/${pathSegments.slice(0, index + 1).join('/')}`;
        const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
        return { label, href };
    });

    return (
        <section className={`breadcrumbs color-${colorScheme} gradient py-25`}>
            <div className={sectionWidth}>
                <ul className="breadcrumb-list list-none my-0 px-0 fs-small-1 flex flex-wrap" role="navigation" aria-label="breadcrumbs">
                    <li className="breadcrumb-item dot-between inline-flex align-center light-dark-grey">
                        <Link href="/" className="breadcrumb-link no-underline light-dark-grey">
                            Home
                        </Link>
                    </li>
                    {breadcrumbs.map((crumb, index) => (
                        <li key={index} className="breadcrumb-item dot-between inline-flex align-center">
                            {index === breadcrumbs.length - 1 ? (
                                <span className="breadcrumb-link no-underline heading-color" aria-current="page">
                                    {crumb.label}
                                </span>
                            ) : (
                                <Link href={crumb.href} className="breadcrumb-link no-underline light-dark-grey">
                                    {crumb.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
