'use client';

import { useState, ReactNode } from 'react';

interface CollapsibleBlockProps {
    title: string;
    children: ReactNode;
    defaultOpen?: boolean;
}

export default function CollapsibleBlock({ title, children, defaultOpen = false }: CollapsibleBlockProps) {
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
