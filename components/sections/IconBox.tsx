import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface IconBoxItem {
    icon?: any;
    title?: string;
    description?: string;
    link?: string;
}

interface IconBoxProps {
    heading?: string;
    items?: IconBoxItem[];
    layout?: string;
    columnsDesktop?: number;
    iconPosition?: string;
    textAlignment?: string;
}

export default function IconBox({
    heading,
    items = [],
    layout = 'row',
    columnsDesktop = 4,
    iconPosition = 'top',
    textAlignment = 'center',
}: IconBoxProps) {
    if (!items || items.length === 0) {
        return null;
    }

    const gridCols: { [key: number]: string } = {
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-1 md:grid-cols-3',
        4: 'grid-cols-2 md:grid-cols-4',
        5: 'grid-cols-2 md:grid-cols-5',
        6: 'grid-cols-3 md:grid-cols-6',
    };

    const itemClasses = iconPosition === 'left'
        ? 'flex items-start gap-4'
        : 'flex flex-col items-center';

    return (
        <section className="section icon-box py-16">
            <div className="container mx-auto px-4">
                {heading && (
                    <h2 className="text-3xl font-bold text-center mb-12">{heading}</h2>
                )}

                <div className={layout === 'row'
                    ? `flex flex-wrap justify-center gap-8`
                    : `grid ${gridCols[columnsDesktop] || gridCols[4]} gap-8`
                }>
                    {items.map((item, index) => {
                        const content = (
                            <div
                                key={index}
                                className={`${itemClasses} text-${textAlignment} ${layout === 'row' ? 'flex-1 min-w-[200px] max-w-[280px]' : ''}`}
                            >
                                {item.icon && (
                                    <div className={`${iconPosition === 'top' ? 'mb-4' : ''} w-16 h-16 flex-shrink-0`}>
                                        <Image
                                            src={urlFor(item.icon).width(100).url()}
                                            alt={item.title || 'Feature icon'}
                                            width={64}
                                            height={64}
                                            className="object-contain"
                                        />
                                    </div>
                                )}
                                <div>
                                    {item.title && (
                                        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                    )}
                                    {item.description && (
                                        <p className="text-gray-600 text-sm">{item.description}</p>
                                    )}
                                </div>
                            </div>
                        );

                        if (item.link) {
                            return (
                                <a key={index} href={item.link} className="hover:opacity-80 transition-opacity">
                                    {content}
                                </a>
                            );
                        }

                        return content;
                    })}
                </div>
            </div>
        </section>
    );
}
