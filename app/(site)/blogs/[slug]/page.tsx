import { getBlog } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';

// Blog Page with Glozin Theme Classes
export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if (!blog) {
        notFound();
    }

    // Display settings (could be fetched from Sanity in future)
    const layout = 'grid'; // grid or list
    const itemsPerRow = 3;
    const enableSidebar = false;
    const sidebarPosition = 'left';

    return (
        <div
            className="section sec__blog-list"
            style={{ '--section-pt': '40', '--section-pb': '60', '--col-gap-desktop': '6rem', '--col-width': '27rem' } as React.CSSProperties}
        >
            <div className="stretch_width">
                <div className={`blog-grid-container ${enableSidebar ? 'flex flex-wrap flex-md-nowrap gap-40 justify-between' : ''} ${enableSidebar && sidebarPosition === 'left' ? 'flex-row-reverse' : ''}`}>
                    <div className={`main-blog w-full ${enableSidebar ? 'col-md-remaining' : ''}`}>
                        <div className="sticky top-30">
                            {/* Blog Header */}
                            <div className="section__header mb-33 mb-sm-20 text-center">
                                <h1 className="section__header-heading heading-letter-spacing mt-0 h0">
                                    {blog.title}
                                </h1>
                                {blog.description && (
                                    <div className="section__header-des rich__text-m0 mt-15 container-min mx-auto">
                                        <p>{blog.description}</p>
                                    </div>
                                )}
                            </div>

                            {/* Articles Grid */}
                            <div
                                id="blog-articles"
                                className={`blog-articles row-gap-custom ${layout === 'grid' ? 'grid grid-cols gap' : 'flex flex-column'}`}
                                style={{
                                    '--col-desktop': itemsPerRow,
                                    '--col-tablet': 2,
                                    '--col-number': 1,
                                    '--col-gap-desktop': '30px',
                                    '--row-gap': '4rem',
                                } as React.CSSProperties}
                            >
                                {blog.articles?.length === 0 ? (
                                    <div className="message-info rounded-5 my-0 inline-flex align-center w-full gap-5">
                                        No articles found.
                                    </div>
                                ) : (
                                    blog.articles?.map((article: any) => (
                                        <article key={article._id} className="blog-article article-card">
                                            {/* Article Card */}
                                            <div className="article-card__image relative overflow-hidden rounded mb-20">
                                                <Link href={`/blogs/${blog.slug.current}/${article.slug.current}`} className="article-card__link block">
                                                    {article.image ? (
                                                        <div className="article-card__media relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
                                                            <Image
                                                                src={urlFor(article.image).url()}
                                                                alt={article.title}
                                                                width={400}
                                                                height={400}
                                                                className="article-card__img object-cover w-full h-full"
                                                            />
                                                        </div>
                                                    ) : (
                                                        <div className="article-card__placeholder bg-gray-100 flex content-center" style={{ aspectRatio: '1/1' }}>
                                                            <span className="text-color">No Image</span>
                                                        </div>
                                                    )}
                                                </Link>
                                            </div>

                                            {/* Article Info */}
                                            <div className="article-card__content text-center">
                                                {/* Category/Blog Name */}
                                                <div className="article-card__category mb-10">
                                                    <Link
                                                        href={`/blogs/${blog.slug.current}`}
                                                        className="inline-flex fs-13 btn-rounded border py-8 px-20 lh-normal no-underline heading-color"
                                                    >
                                                        {blog.title}
                                                    </Link>
                                                </div>

                                                {/* Title */}
                                                <h2 className="article-card__title h5 heading-letter-spacing mt-0 mb-10">
                                                    <Link
                                                        href={`/blogs/${blog.slug.current}/${article.slug.current}`}
                                                        className="article-card__title-link no-underline heading-color"
                                                    >
                                                        {article.title}
                                                    </Link>
                                                </h2>

                                                {/* Meta */}
                                                <div className="article_meta lh-normal flex flex-wrap align-center justify-content-center gap-10 mb-10">
                                                    {article.author && (
                                                        <div className="article-card-author dot-between inline-flex align-center">
                                                            <span className="text-color">By </span>
                                                            <span className="primary-color heading_weight ms-5">{article.author}</span>
                                                        </div>
                                                    )}
                                                    {article.publishedAt && (
                                                        <div className="article-card-date dot-between inline-flex align-center text-color">
                                                            {new Date(article.publishedAt).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: '2-digit',
                                                                year: 'numeric'
                                                            })}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Excerpt */}
                                                {article.excerpt && (
                                                    <p className="article-card__excerpt text-color mb-15 line-clamp-3">
                                                        {article.excerpt}
                                                    </p>
                                                )}

                                                {/* Read More */}
                                                <Link
                                                    href={`/blogs/${blog.slug.current}/${article.slug.current}`}
                                                    className="article-card__readmore btn btn-primary inline-flex align-center gap-10"
                                                >
                                                    Read More
                                                    <svg width="5" height="9" fill="none" viewBox="0 0 5 9">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1 1l3.5 3.5L1 8" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </article>
                                    ))
                                )}
                            </div>

                            {/* Pagination (placeholder) */}
                            <div className="pagination flex justify-center gap-10 mt-40">
                                <button className="pagination__btn btn-hover">1</button>
                                <button className="pagination__btn btn-hover">2</button>
                                <button className="pagination__btn btn-hover">Next</button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar (if enabled) */}
                    {enableSidebar && (
                        <div className="blog-sidebar col-md-w-custom sticky top-30">
                            <div className="blog-sidebar__inner">
                                {/* Sidebar blocks would go here */}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
