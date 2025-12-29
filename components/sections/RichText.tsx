import { PortableText } from '@portabletext/react';

interface RichTextProps {
    heading?: string;
    content?: any[];
    textAlignment?: string;
    maxWidth?: string;
}

export default function RichText({
    heading,
    content = [],
    textAlignment = 'left',
    maxWidth = 'medium',
}: RichTextProps) {
    const maxWidthClass: { [key: string]: string } = {
        small: 'max-w-xl',
        medium: 'max-w-3xl',
        large: 'max-w-5xl',
        full: 'max-w-full',
    };

    return (
        <section className="section rich-text py-16">
            <div className="container mx-auto px-4">
                <div className={`${maxWidthClass[maxWidth] || maxWidthClass.medium} mx-auto text-${textAlignment}`}>
                    {heading && (
                        <h2 className="text-3xl font-bold mb-8">{heading}</h2>
                    )}
                    {content && content.length > 0 && (
                        <div className="prose prose-lg max-w-none">
                            <PortableText value={content} />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
