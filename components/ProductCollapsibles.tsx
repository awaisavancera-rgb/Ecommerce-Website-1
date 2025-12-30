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
            tabIndex={0}
        >
            <h3
                className="h6 my-0 pointer py-17 relative collapsible-heading heading-letter-spacing"
                onClick={handleToggle}
            >
                {title}
                <span className="open-children-toggle absolute inset-0 flex flex-end pointer">
                    <span className="icon_plus-animation"></span>
                </span>
            </h3>
            <div
                className={`overflow-hidden ${isOpen ? 'open_collab' : ''} collapsible-content`}
                style={{ display: isOpen ? 'block' : 'none' }}
            >
                <div className="collapsible-content_inner mb-12 rich__text-m0">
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
        <div className="product-collapsibles">
            {/* Description */}
            <CollapsibleBlock title="Description" defaultOpen={true}>
                {description ? (
                    <PortableText value={description} />
                ) : (
                    <p className="text-color">No description available.</p>
                )}
            </CollapsibleBlock>

            {/* Specifications */}
            {specifications && specifications.length > 0 && (
                <CollapsibleBlock title="Specifications">
                    <table className="specifications-table w-full">
                        <tbody>
                            {specifications.map((spec: any, idx: number) => (
                                <tr key={idx} className="border-bottom">
                                    <td className="py-10 heading-color">{spec.name || spec.label}</td>
                                    <td className="py-10 text-color">{spec.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CollapsibleBlock>
            )}

            {/* Shipping and Returns */}
            {shippingAndReturns && (
                <CollapsibleBlock title="Shipping and Returns">
                    <PortableText value={shippingAndReturns} />
                </CollapsibleBlock>
            )}

            {/* Return Policies */}
            {returnPolicies && (
                <CollapsibleBlock title="Return Policies">
                    <PortableText value={returnPolicies} />
                </CollapsibleBlock>
            )}
        </div>
    );
}
