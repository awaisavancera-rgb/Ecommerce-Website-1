'use client';

import { useState } from 'react';

interface FAQItem {
    question?: string;
    answer?: string;
}

interface FAQProps {
    heading?: string;
    subheading?: string;
    faqs?: FAQItem[];
    layout?: string;
    expandFirst?: boolean;
}

export default function FAQ({
    heading,
    subheading,
    faqs = [],
    layout = 'single',
    expandFirst = true,
}: FAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(expandFirst ? 0 : null);

    if (!faqs || faqs.length === 0) {
        return null;
    }

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const renderFaqItem = (faq: FAQItem, index: number) => (
        <div key={index} className="border-b border-gray-200">
            <button
                onClick={() => toggleFaq(index)}
                className="w-full py-5 flex justify-between items-center text-left hover:text-primary transition-colors"
            >
                <span className="text-lg font-medium pr-4">{faq.question}</span>
                <span className="flex-shrink-0 text-2xl">
                    {openIndex === index ? '−' : '+'}
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 pb-5' : 'max-h-0'
                    }`}
            >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
        </div>
    );

    return (
        <section className="section faq py-16">
            <div className="container mx-auto px-4">
                {(heading || subheading) && (
                    <div className="text-center mb-12">
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                {layout === 'two' ? (
                    <div className="grid md:grid-cols-2 gap-x-12 max-w-6xl mx-auto">
                        <div className="border-t border-gray-200">
                            {faqs.filter((_, i) => i % 2 === 0).map((faq, i) => renderFaqItem(faq, i * 2))}
                        </div>
                        <div className="border-t border-gray-200">
                            {faqs.filter((_, i) => i % 2 === 1).map((faq, i) => renderFaqItem(faq, i * 2 + 1))}
                        </div>
                    </div>
                ) : (
                    <div className="max-w-3xl mx-auto border-t border-gray-200">
                        {faqs.map(renderFaqItem)}
                    </div>
                )}
            </div>
        </section>
    );
}
