import { getArticle } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import { Calendar, User, Tag } from 'lucide-react';
import { PortableText } from '@portabletext/react';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string; articleSlug: string }> }) {
    const { slug, articleSlug } = await params;
    const article = await getArticle(articleSlug);

    if (!article) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-8 text-center">
                    <div className="flex items-center justify-center text-sm text-gray-500 mb-4 space-x-4">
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
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{article.title}</h1>
                    {article.tags && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {article.tags.map((tag: string) => (
                                <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                                    <Tag className="w-3 h-3 mr-1" />
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </header>

                {/* Main Image */}
                {article.image && (
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-12 bg-gray-100">
                        <Image
                            src={urlFor(article.image).url()}
                            alt={article.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none mx-auto">
                    {article.body ? (
                        <PortableText value={article.body} />
                    ) : (
                        <p className="text-gray-500 italic">No content available.</p>
                    )}
                </div>

                {/* Footer / Related */}
                {article.relatedArticles?.length > 0 && (
                    <div className="mt-16 pt-12 border-t">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {article.relatedArticles.map((related: any) => (
                                <Link key={related._id} href={`/blogs/${slug}/${related.slug.current}`} className="group flex gap-4">
                                    <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                                        {related.image && (
                                            <Image
                                                src={urlFor(related.image).url()}
                                                alt={related.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform"
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                                            {related.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {new Date(related.publishedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </div>
    );
}
