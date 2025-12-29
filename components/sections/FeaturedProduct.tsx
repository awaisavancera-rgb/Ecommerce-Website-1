import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface FeatureItem {
    icon?: any;
    text?: string;
}

interface ProductData {
    title?: string;
    description?: string;
    price?: string;
    comparePrice?: string;
    image?: any;
    gallery?: any[];
    link?: string;
    badge?: string;
}

interface FeaturedProductProps {
    heading?: string;
    subheading?: string;
    product?: ProductData;
    features?: FeatureItem[];
    layout?: string;
}

export default function FeaturedProduct({
    heading,
    subheading,
    product,
    features = [],
    layout = 'image-left',
}: FeaturedProductProps) {
    if (!product) {
        return null;
    }

    const isImageLeft = layout === 'image-left';

    return (
        <section className="section featured-product py-16">
            <div className="container mx-auto px-4">
                {(heading || subheading) && (
                    <div className="text-center mb-12">
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                <div className={`flex flex-col ${isImageLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}>
                    {/* Product Image */}
                    <div className="w-full md:w-1/2">
                        <div className="relative aspect-square overflow-hidden bg-gray-100 rounded-lg">
                            {product.badge && (
                                <span className="absolute top-4 left-4 z-10 bg-red-500 text-white text-sm px-3 py-1 rounded">
                                    {product.badge}
                                </span>
                            )}
                            {product.image && (
                                <Image
                                    src={urlFor(product.image).width(800).url()}
                                    alt={product.title || 'Featured product'}
                                    fill
                                    className="object-cover"
                                />
                            )}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="w-full md:w-1/2">
                        {product.title && (
                            <h3 className="text-2xl md:text-3xl font-bold mb-4">{product.title}</h3>
                        )}

                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-2xl font-bold">{product.price}</span>
                            {product.comparePrice && (
                                <span className="text-gray-400 line-through text-xl">{product.comparePrice}</span>
                            )}
                        </div>

                        {product.description && (
                            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                        )}

                        {/* Features */}
                        {features.length > 0 && (
                            <div className="mb-8 space-y-3">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        {feature.icon && (
                                            <Image
                                                src={urlFor(feature.icon).width(40).url()}
                                                alt=""
                                                width={24}
                                                height={24}
                                            />
                                        )}
                                        <span>{feature.text}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {product.link && (
                            <a
                                href={product.link}
                                className="inline-block bg-black text-white px-8 py-4 rounded hover:bg-gray-800 transition-colors"
                            >
                                Shop Now
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
