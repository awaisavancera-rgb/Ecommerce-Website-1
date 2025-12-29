import { getProduct } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                        {product.images?.[0] && (
                            <Image
                                src={urlFor(product.images[0]).url()}
                                alt={product.title}
                                fill
                                className="object-cover"
                            />
                        )}
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {product.images?.map((image: any, index: number) => (
                            <div key={index} className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 cursor-pointer">
                                <Image
                                    src={urlFor(image).url()}
                                    alt={`${product.title} - Image ${index + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                        <div className="mt-2 flex items-center space-x-4">
                            <p className="text-2xl font-semibold text-gray-900">${product.price}</p>
                            {product.compareAtPrice && (
                                <p className="text-lg text-gray-500 line-through">${product.compareAtPrice}</p>
                            )}
                        </div>
                    </div>

                    {/* Short Description */}
                    {product.shortDescription && (
                        <p className="text-gray-600">{product.shortDescription}</p>
                    )}

                    {/* Variants */}
                    {product.options?.map((option: any) => (
                        <div key={option._key}>
                            <h3 className="text-sm font-medium text-gray-900">{option.name}</h3>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {option.values.map((value: string) => (
                                    <button
                                        key={value}
                                        className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Add to Cart */}
                    <div className="flex space-x-4">
                        <input
                            type="number"
                            min="1"
                            defaultValue="1"
                            className="w-20 px-4 py-2 border rounded-md"
                        />
                        <button className="flex-1 bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors">
                            Add to Cart
                        </button>
                    </div>

                    {/* Description Accordion */}
                    <div className="border-t pt-6">
                        <h3 className="text-lg font-medium text-gray-900">Description</h3>
                        <div className="mt-4 prose prose-sm text-gray-500">
                            {/* Render Portable Text here - simplified for now */}
                            <p>Product description goes here.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {product.relatedProducts?.length > 0 && (
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {product.relatedProducts.map((related: any) => (
                            <Link key={related._id} href={`/products/${related.slug.current}`} className="group">
                                <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                                    {related.images?.[0] && (
                                        <Image
                                            src={urlFor(related.images[0]).url()}
                                            alt={related.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    )}
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-sm font-medium text-gray-900">{related.title}</h3>
                                    <p className="mt-1 text-sm text-gray-500">${related.price}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
