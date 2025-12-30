'use client';

import { useState, ReactNode } from 'react';
import { PortableText } from '@portabletext/react';

interface CollapsibleBlockProps {
    title: string;
    children: ReactNode;
    defaultOpen?: boolean;
}

function CollapsibleBlock({ title, children, defaultOpen = false }: CollapsibleBlockProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div
            className={`bls-toggle ${isOpen ? 'active' : ''} relative border-bottom block`}
        >
            <h3
                className="h6 my-0 pointer py-17 relative collapsible-heading heading-letter-spacing flex items-center justify-between pr-20"
                onClick={handleToggle}
            >
                <span className="fw-bold fs-16">{title}</span>
                <span className="open-children-toggle absolute right-0 top-1/2 -translate-y-1/2">
                    <span className={`icon_plus-animation relative w-12 h-12 block ${isOpen ? 'active' : ''}`}>
                        <span className="absolute top-1/2 left-0 w-full h-1.5 bg-black -translate-y-1/2"></span>
                        <span className={`absolute top-0 left-1/2 w-1.5 h-full bg-black -translate-x-1/2 transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-0' : ''}`}></span>
                    </span>
                </span>
            </h3>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100 mb-20' : 'max-h-0 opacity-0'}`}
            >
                <div className="collapsible-content_inner rich__text-m0 fs-14 text-gray-600 leading-relaxed">
                    {children}
                </div>
            </div>
        </div>
    );
}

interface ProductCollapsiblesProps {
    description?: any;
    specifications?: { label: string; value: string }[];
    shippingAndReturns?: any;
    returnPolicies?: any;
}

export default function ProductCollapsibles({
    description,
    specifications,
    shippingAndReturns,
    returnPolicies
}: ProductCollapsiblesProps) {
    return (
        <div className="product-collapsibles mt-30">
            {/* Description */}
            <CollapsibleBlock title="Description" defaultOpen={true}>
                {Array.isArray(description) && description.length > 0 ? (
                    <div className="prose prose-sm max-w-none">
                        <PortableText value={description} />
                    </div>
                ) : (
                    <p>No description available.</p>
                )}
            </CollapsibleBlock>

            {/* Specifications */}
            {Array.isArray(specifications) && specifications.length > 0 && (
                <CollapsibleBlock title="Specifications">
                    <table className="specifications-table w-full text-left">
                        <tbody>
                            {specifications.map((spec: any, idx: number) => (
                                <tr key={idx} className="border-bottom last:border-0">
                                    <td className="py-12 fw-bold heading-color w-1/3">{spec.name || spec.label}</td>
                                    <td className="py-12 text-color">{spec.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CollapsibleBlock>
            )}

            {/* Shipping and Returns */}
            {Array.isArray(shippingAndReturns) && shippingAndReturns.length > 0 && (
                <CollapsibleBlock title="Shipping and Returns">
                    <div className="prose prose-sm max-w-none">
                        <PortableText value={shippingAndReturns} />
                    </div>
                </CollapsibleBlock>
            )}

            {/* Return Policies */}
            {Array.isArray(returnPolicies) && returnPolicies.length > 0 && (
                <CollapsibleBlock title="Return Policies">
                    <div className="prose prose-sm max-w-none">
                        <PortableText value={returnPolicies} />
                    </div>
                </CollapsibleBlock>
            )}
        </div>
    );
}
