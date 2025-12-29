import { getCollection } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const collection = await getCollection(slug);

    if (!collection) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Banner */}
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden mb-8 bg-gray-100">
                {collection.banner ? (
                    <Image
                        src={urlFor(collection.banner).url()}
                        alt={collection.title}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-gray-200">
                        <h1 className="text-4xl font-bold text-gray-900">{collection.title}</h1>
                    </div>
                )}
                {collection.banner && (
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                        <h1 className="text-4xl font-bold text-white">{collection.title}</h1>
                    </div>
                )}
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters (Mockup for now) */}
                <div className="w-full md:w-1/4 space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Availability</h3>
                        <div className="space-y-2">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded border-gray-300" />
                                <span>In stock</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded border-gray-300" />
                                <span>Out of stock</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Price</h3>
                        <div className="flex items-center space-x-2">
                            <input type="number" placeholder="From" className="w-full border rounded px-2 py-1" />
                            <span>-</span>
                            <input type="number" placeholder="To" className="w-full border rounded px-2 py-1" />
                        </div>
                    </div>
                    {/* Add more filters as needed */}
                </div>

                {/* Product Grid */}
                <div className="w-full md:w-3/4">
                    {/* Sort & Count */}
                    <div className="flex justify-between items-center mb-6">
                        <p className="text-gray-500">{collection.products?.length || 0} products</p>
                        <select className="border rounded-md px-3 py-1">
                            <option>Featured</option>
                            <option>Best Selling</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {collection.products?.map((product: any) => (
                            <Link key={product._id} href={`/products/${product.slug.current}`} className="group">
                                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-gray-100">
                                    {product.images?.[0] && (
                                        <Image
                                            src={urlFor(product.images[0]).url()}
                                            alt={product.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    )}
                                    {/* Badges */}
                                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                                        {product.badges?.map((badge: string) => (
                                            <span key={badge} className="bg-black text-white text-xs px-2 py-1 rounded uppercase">
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-sm font-medium text-gray-900">{product.title}</h3>
                                    <div className="mt-1 flex items-center space-x-2">
                                        <p className="text-sm font-semibold text-gray-900">${product.price}</p>
                                        {product.compareAtPrice && (
                                            <p className="text-sm text-gray-500 line-through">${product.compareAtPrice}</p>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination (Mockup) */}
                    <div className="mt-12 flex justify-center space-x-2">
                        <button className="px-4 py-2 border rounded hover:bg-gray-50">1</button>
                        <button className="px-4 py-2 border rounded hover:bg-gray-50">2</button>
                        <button className="px-4 py-2 border rounded hover:bg-gray-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
