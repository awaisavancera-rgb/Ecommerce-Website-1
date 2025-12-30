import { getArticle } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';

// Article Page with Glozin Theme Classes
export default async function ArticlePage({ params }: { params: Promise<{ slug: string; articleSlug: string }> }) {
    const { slug, articleSlug } = await params;
    const article = await getArticle(articleSlug);

    if (!article) {
        notFound();
    }

    return (
        <div
            id="singleBlogPost"
            className="section sec__article"
            style={{ '--section-pt': '40', '--section-pb': '60' } as React.CSSProperties}
        >
            <div className="stretch_width">
                <article className="article-template single__post-content" itemScope itemType="http://schema.org/BlogPosting">
                    {/* Breadcrumbs */}
                    <div className="single-post-breadcrumbs py-30 container-min">
                        <nav className="breadcrumbs flex align-center gap-10 fs-small-1">
                            <Link href="/" className="breadcrumb-link text-color no-underline">Home</Link>
                            <span className="breadcrumb-separator text-color">/</span>
                            <Link href={`/blogs/${slug}`} className="breadcrumb-link text-color no-underline">
                                {article.blog?.title || 'Blog'}
                            </Link>
                            <span className="breadcrumb-separator text-color">/</span>
                            <span className="breadcrumb-current heading-color">{article.title}</span>
                        </nav>
                    </div>

                    {/* Title Block */}
                    <div className="single__post-header text-center page-title container-min">
                        <h1 className="heading-letter-spacing article-template__title mb-15 h0 mt-15" itemProp="headline">
                            {article.title}
                        </h1>
                    </div>

                    {/* Category Badge */}
                    {article.blog && (
                        <div className="lh-normal flex flex-wrap gap-10 justify-content-center mt-30 container-min">
                            <Link
                                href={`/blogs/${slug}`}
                                className="inline-flex fs-13 btn-rounded border py-8 px-20 lh-normal no-underline heading-color"
                            >
                                <span>{article.blog.title}</span>
                            </Link>
                        </div>
                    )}

                    {/* Meta: Author & Date */}
                    <div className="article_meta lh-normal flex flex-wrap align-center justify-content-center mt-15 container-min">
                        {article.author && (
                            <div className="article-card-author dot-between inline-flex align-center">
                                Post by
                                <span className="primary-color heading_weight ms-5">{article.author}</span>
                            </div>
                        )}
                        {article.publishedAt && (
                            <div className="article-card-date dot-between inline-flex align-center" itemProp="dateCreated pubdate datePublished">
                                {new Date(article.publishedAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: '2-digit',
                                    year: 'numeric'
                                })}
                            </div>
                        )}
                    </div>

                    {/* Featured Image */}
                    {article.image && (
                        <div className="rounded rounded-corner-item text-center mb-40 mt-40 container-min" itemProp="image">
                            <div className="rounded-corner-item relative overflow-hidden media">
                                <Image
                                    src={urlFor(article.image).url()}
                                    alt={article.title}
                                    width={1200}
                                    height={675}
                                    className="rounded w-full object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    )}

                    {/* Article Content */}
                    <div className="container-min article-template__content mt-40 rte" itemProp="articleBody">
                        {article.body ? (
                            <PortableText value={article.body} />
                        ) : (
                            <p className="text-color">No content available.</p>
                        )}
                    </div>

                    {/* Tags & Share */}
                    {article.tags && article.tags.length > 0 && (
                        <div className="mt-40 flex flex-wrap gap-15 justify-between align-center container-min">
                            <div className="blog-tag flex gap-10 flex-wrap align-center">
                                <span className="heading-style">Tags:</span>
                                <ul className="blogTagsList list-inline p-0 list-none my-0 flex flex-wrap gap-10">
                                    {article.tags.map((tag: string) => (
                                        <li key={tag} className="blog-tag">
                                            <Link href={`/blogs/${slug}?tag=${tag}`} className="inline-flex fs-13 border py-5 px-15 rounded no-underline heading-color">
                                                {tag}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Social Share */}
                            <div className="flex align-center gap-15 flex-wrap">
                                <span className="heading-style">Share:</span>
                                <ul className="list-social list-unstyled flex flex-wrap gap-10">
                                    <li className="list-social__item lh-1">
                                        <button className="w-40 h-40 inline-flex content-center border rounded-50 pointer">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
                                            </svg>
                                        </button>
                                    </li>
                                    <li className="list-social__item lh-1">
                                        <button className="w-40 h-40 inline-flex content-center border rounded-50 pointer">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M23.44 4.83c-.8.37-1.5.38-2.22.02.93-.56.98-.96 1.32-2.02-.88.52-1.86.9-2.9 1.1-.82-.88-2-1.43-3.3-1.43-2.5 0-4.55 2.04-4.55 4.54 0 .36.03.7.1 1.04-3.77-.2-7.12-2-9.36-4.75-.4.67-.6 1.45-.6 2.3 0 1.56.8 2.95 2 3.77-.74-.03-1.44-.23-2.05-.57v.06c0 2.2 1.56 4.03 3.64 4.44-.67.2-1.37.2-2.06.08.58 1.8 2.26 3.12 4.25 3.16C5.78 18.1 3.37 18.74 1 18.46c2 1.3 4.4 2.04 6.97 2.04 8.35 0 12.92-6.92 12.92-12.93 0-.2 0-.4-.02-.6.9-.63 1.96-1.22 2.56-2.14z" />
                                            </svg>
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {/* Related Articles */}
                    {article.relatedArticles && article.relatedArticles.length > 0 && (
                        <div className="blog-post-related pt-55 border-top container-min mt-50">
                            <div className="section__header mb-33 mb-sm-20 text-center">
                                <h2 className="section__header-heading heading-letter-spacing mt-0">
                                    Related Posts
                                </h2>
                            </div>
                            <div className="blog-posts-main">
                                <div
                                    className="grid gap row-gap-custom"
                                    style={{
                                        '--col-desktop': 3,
                                        '--col-tablet': 2,
                                        '--col-number': 1,
                                        '--row-gap': '3rem',
                                    } as React.CSSProperties}
                                >
                                    {article.relatedArticles.map((related: any) => (
                                        <div key={related._id} className="blog-posts-item">
                                            <article className="article-card">
                                                <div className="article-card__image relative overflow-hidden rounded mb-15">
                                                    <Link href={`/blogs/${slug}/${related.slug?.current}`} className="block">
                                                        {related.image ? (
                                                            <div className="relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
                                                                <Image
                                                                    src={urlFor(related.image).url()}
                                                                    alt={related.title}
                                                                    width={300}
                                                                    height={300}
                                                                    className="object-cover w-full h-full"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="bg-gray-100" style={{ aspectRatio: '1/1' }} />
                                                        )}
                                                    </Link>
                                                </div>
                                                <div className="article-card__content text-center">
                                                    <h3 className="article-card__title h6 heading-letter-spacing mt-0 mb-10">
                                                        <Link
                                                            href={`/blogs/${slug}/${related.slug?.current}`}
                                                            className="no-underline heading-color"
                                                        >
                                                            {related.title}
                                                        </Link>
                                                    </h3>
                                                    {related.publishedAt && (
                                                        <p className="article-card__date text-color fs-small-1">
                                                            {new Date(related.publishedAt).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: '2-digit',
                                                                year: 'numeric'
                                                            })}
                                                        </p>
                                                    )}
                                                </div>
                                            </article>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </article>
            </div>
        </div>
    );
}
