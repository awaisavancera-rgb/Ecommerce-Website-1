import { getBlog } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import { Calendar, User } from 'lucide-react';

export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if (!blog) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{blog.title}</h1>
                {blog.description && (
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">{blog.description}</p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blog.articles?.map((article: any) => (
                    <article key={article._id} className="flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <Link href={`/blogs/${blog.slug.current}/${article.slug.current}`} className="relative h-64 bg-gray-100">
                            {article.image ? (
                                <Image
                                    src={urlFor(article.image).url()}
                                    alt={article.title}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">
                                    <span className="text-lg">No Image</span>
                                </div>
                            )}
                        </Link>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                                <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {new Date(article.publishedAt).toLocaleDateString()}
                                </div>
                                {article.author && (
                                    <div className="flex items-center">
                                        <User className="w-4 h-4 mr-1" />
                                        {article.author}
                                    </div>
                                )}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                <Link href={`/blogs/${blog.slug.current}/${article.slug.current}`} className="hover:text-blue-600 transition-colors">
                                    {article.title}
                                </Link>
                            </h2>
                            {article.excerpt && (
                                <p className="text-gray-600 mb-4 line-clamp-3 flex-1">{article.excerpt}</p>
                            )}
                            <Link
                                href={`/blogs/${blog.slug.current}/${article.slug.current}`}
                                className="inline-flex items-center text-blue-600 font-medium hover:underline mt-auto"
                            >
                                Read More
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
