import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity';

interface BlogPostsProps {
    heading?: string;
    description?: string;
    showViewAll?: boolean;
    itemsToShow?: number;
    itemsPerRow?: number;
    columnGap?: number;
    imageRatio?: string;
    showCategory?: boolean;
    showAuthor?: boolean;
    showDate?: boolean;
    showExcerpt?: boolean;
    sectionWidth?: string;
    colorScheme?: string;
}

export default function BlogPosts({
    heading = 'Blog post',
    description,
    showViewAll = false,
    itemsToShow = 4,
    itemsPerRow = 4,
    columnGap = 30,
    imageRatio = 'square',
    showCategory = true,
    showAuthor = true,
    showDate = true,
    showExcerpt = true,
    sectionWidth = 'fluid_container',
    colorScheme = 'default-color-scheme'
}: BlogPostsProps) {
    // Mock data for demonstration
    const mockArticles = Array.from({ length: itemsToShow }).map((_, i) => ({
        id: i,
        title: `Sample Blog Post ${i + 1}`,
        excerpt: 'This is a sample excerpt for the blog post. It gives a brief overview of the content...',
        author: 'Admin',
        date: 'Oct 24, 2023',
        category: 'Fashion',
        image: null
    }));

    return (
        <section className={`section sec__blog-post color-${colorScheme} gradient py-50`}>
            <div className={sectionWidth}>
                {(heading || description || showViewAll) && (
                    <div className="section__header mb-33 text-center flex flex-col items-center">
                        {heading && <h2 className="section__header-heading h2 mt-0 mb-10">{heading}</h2>}
                        {description && <div className="section__header-des rich__text-m0 mb-20">{description}</div>}
                        {showViewAll && (
                            <Link href="/blog" className="btn-link underline uppercase tracking-wider fs-12 fw-bold">
                                View All
                            </Link>
                        )}
                    </div>
                )}

                <div
                    className="grid gap-y-30"
                    style={{
                        gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`,
                        columnGap: `${columnGap}px`
                    }}
                >
                    {mockArticles.map((article) => (
                        <div key={article.id} className="blog-posts-item">
                            <div className={`blog-posts-image rounded overflow-hidden relative mb-20 aspect-${imageRatio === 'square' ? '1/1' : imageRatio === 'portrait' ? '3/4' : imageRatio === 'landscape' ? '4/3' : '16/9'}`}>
                                <div className="bg-gray-100 w-full h-full flex items-center justify-center text-gray-400">
                                    No Image
                                </div>
                                {showCategory && (
                                    <div className="absolute top-15 left-15">
                                        <span className="bg-white px-15 py-5 rounded-full fs-12 fw-bold heading-color shadow-sm">
                                            {article.category}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className="blog-posts-info">
                                <h3 className="fs-20 fw-bold mb-10 hover:text-gray-600 transition-colors">
                                    <Link href={`/blog/${article.id}`}>{article.title}</Link>
                                </h3>
                                {showExcerpt && <p className="text-gray-500 fs-14 mb-15 line-clamp-2">{article.excerpt}</p>}
                                <div className="blog-posts-bottom flex gap-15 fs-12 text-gray-400">
                                    {showDate && <span>{article.date}</span>}
                                    {showAuthor && <span>by {article.author}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
