import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

interface BundleProduct {
    title?: string;
    price?: string;
    image?: any;
    link?: string;
}

interface ProductBundleProps {
    heading?: string;
    subheading?: string;
    bundleTitle?: string;
    products?: BundleProduct[];
    bundlePrice?: string;
    originalPrice?: string;
    savings?: string;
    ctaText?: string;
}

export default function ProductBundle({
    heading,
    subheading,
    bundleTitle,
    products = [],
    bundlePrice,
    originalPrice,
    savings,
    ctaText = 'Add Bundle to Cart',
}: ProductBundleProps) {
    if (!products || products.length === 0) {
        return null;
    }

    return (
        <section className="section product-bundle py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                {(heading || subheading) && (
                    <div className="text-center mb-12">
                        {subheading && <p className="text-sm uppercase tracking-wider mb-2">{subheading}</p>}
                        {heading && <h2 className="text-3xl md:text-4xl font-bold">{heading}</h2>}
                    </div>
                )}

                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
                    {bundleTitle && (
                        <h3 className="text-2xl font-bold text-center mb-8">{bundleTitle}</h3>
                    )}

                    {/* Bundle Products */}
                    <div className="flex flex-wrap justify-center items-center gap-4 mb-8">
                        {products.map((product, index) => (
                            <div key={index} className="flex items-center">
                                <div className="text-center">
                                    <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-2 bg-gray-100 rounded-lg overflow-hidden">
                                        {product.image && (
                                            <Image
                                                src={urlFor(product.image).width(200).url()}
                                                alt={product.title || 'Bundle product'}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>
                                    <p className="text-sm font-medium">{product.title}</p>
                                    <p className="text-sm text-gray-500">{product.price}</p>
                                </div>
                                {index < products.length - 1 && (
                                    <span className="mx-4 text-3xl text-gray-300">+</span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Bundle Pricing */}
                    <div className="text-center border-t pt-6">
                        <div className="flex justify-center items-center gap-4 mb-4">
                            {originalPrice && (
                                <span className="text-xl text-gray-400 line-through">{originalPrice}</span>
                            )}
                            {bundlePrice && (
                                <span className="text-3xl font-bold text-green-600">{bundlePrice}</span>
                            )}
                            {savings && (
                                <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
                                    {savings}
                                </span>
                            )}
                        </div>

                        <button className="bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors text-lg font-medium">
                            {ctaText}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
