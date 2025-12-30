import { getCollection } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';

// Collection Page with Dashboard-Driven Display Settings
export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const collection = await getCollection(slug);

    if (!collection) {
        notFound();
    }

    // Extract display settings with defaults
    const {
        defaultLayout = 'grid',
        filterLayout = 'vertical',
        sidebarPosition = 'left',
        productsPerRow = 4,
        enableFiltering = true,
        enabledFilters = ['price', 'availability', 'color', 'size'],
        enableSorting = true,
        enableGridListToggle = true,
        paginationType = 'default',
    } = collection;

    // Determine grid columns class based on productsPerRow
    const gridColsClass = `grid-columns-${productsPerRow}`;
    const isVerticalFilter = filterLayout === 'vertical' && enableFiltering;
    const showSidebar = isVerticalFilter && sidebarPosition !== 'hidden';

    return (
        <section
            className="section sec__collection-main"
            data-section-id={collection._id}
            style={{ '--section-pt': '0', '--section-pb': '60' } as React.CSSProperties}
        >
            <div className="fluid_container">
                <div
                    className={`${isVerticalFilter ? 'flex flex-nowrap gap' : ''} ${sidebarPosition === 'right' ? 'flex-row-reverse' : ''}`}
                    style={isVerticalFilter ? { '--col-width': '27rem', '--col-gap': '3rem' } as React.CSSProperties : undefined}
                >
                    {/* Sidebar Filters (Vertical) */}
                    {showSidebar && (
                        <div className="collection-sidebar col-1025-w-custom sticky top-30">
                            <div className="collection-sidebar__inner">
                                {/* Availability Filter */}
                                {enabledFilters.includes('availability') && (
                                    <div className="facets__block border-bottom pb-20 mb-20">
                                        <h3 className="h6 facets__heading heading-letter-spacing mb-15">Availability</h3>
                                        <div className="facets__content">
                                            <label className="facets__item flex align-center gap-10 mb-10">
                                                <input type="checkbox" className="facets__checkbox" />
                                                <span className="facets__label">In stock</span>
                                            </label>
                                            <label className="facets__item flex align-center gap-10">
                                                <input type="checkbox" className="facets__checkbox" />
                                                <span className="facets__label">Out of stock</span>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Price Filter */}
                                {enabledFilters.includes('price') && (
                                    <div className="facets__block border-bottom pb-20 mb-20">
                                        <h3 className="h6 facets__heading heading-letter-spacing mb-15">Price</h3>
                                        <div className="facets__content">
                                            <div className="price-filter flex align-center gap-10">
                                                <input type="number" placeholder="From" className="price-filter__input input-style w-full" />
                                                <span className="price-filter__separator">-</span>
                                                <input type="number" placeholder="To" className="price-filter__input input-style w-full" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Color Filter */}
                                {enabledFilters.includes('color') && (
                                    <div className="facets__block border-bottom pb-20 mb-20">
                                        <h3 className="h6 facets__heading heading-letter-spacing mb-15">Color</h3>
                                        <div className="facets__content flex flex-wrap gap-10">
                                            {/* Color swatches would be dynamically rendered */}
                                        </div>
                                    </div>
                                )}

                                {/* Size Filter */}
                                {enabledFilters.includes('size') && (
                                    <div className="facets__block pb-20 mb-20">
                                        <h3 className="h6 facets__heading heading-letter-spacing mb-15">Size</h3>
                                        <div className="facets__content flex flex-wrap gap-10">
                                            {/* Size options would be dynamically rendered */}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Main Product Grid Container */}
                    <div id="productgridcontainer" className={`w-full ${isVerticalFilter ? 'col-1025-remaining' : ''}`}>
                        {/* Toolbar: Sort, Grid/List Toggle, Product Count */}
                        <div className="collection-toolbar flex justify-between align-center mb-30 pb-20 border-bottom">
                            <p className="collection-toolbar__count text-color">
                                {collection.products?.length || 0} products
                            </p>
                            <div className="collection-toolbar__actions flex align-center gap-20">
                                {/* Grid/List Toggle */}
                                {enableGridListToggle && (
                                    <div className="collection-toolbar__view flex gap-10">
                                        <button className={`view-mode-btn ${defaultLayout === 'grid' ? 'active' : ''}`} data-view="grid">
                                            Grid
                                        </button>
                                        <button className={`view-mode-btn ${defaultLayout === 'list' ? 'active' : ''}`} data-view="list">
                                            List
                                        </button>
                                    </div>
                                )}

                                {/* Sort Dropdown */}
                                {enableSorting && (
                                    <div className="collection-toolbar__sort">
                                        <select className="sort-select input-style">
                                            <option value="featured">Featured</option>
                                            <option value="best-selling">Best Selling</option>
                                            <option value="price-ascending">Price: Low to High</option>
                                            <option value="price-descending">Price: High to Low</option>
                                            <option value="created-descending">Date: New to Old</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Product Grid */}
                        <div className="product-grid-container relative">
                            {collection.products?.length === 0 ? (
                                <div className="collection collection--empty">
                                    <div className="message-info rounded-5 my-0 inline-flex align-center w-full gap-5">
                                        No products found in this collection.
                                    </div>
                                </div>
                            ) : (
                                <div
                                    id="product-grid"
                                    className={`grid product-grid ${gridColsClass} gap row-gap-custom`}
                                    style={{
                                        '--col-desktop': productsPerRow,
                                        '--col-tablet': 3,
                                        '--col-number': 2,
                                        '--row-gap': '3rem',
                                        '--col-gap-desktop': '30px',
                                    } as React.CSSProperties}
                                    data-view-mode={productsPerRow}
                                >
                                    {collection.products?.map((product: any) => (
                                        <div key={product._id} className="grid__item">
                                            <div className="product-item">
                                                <div className="product-item__image relative overflow-hidden rounded">
                                                    <Link href={`/products/${product.slug.current}`} className="product-item__link block">
                                                        {product.images?.[0] && (
                                                            <Image
                                                                src={urlFor(product.images[0]).url()}
                                                                alt={product.title}
                                                                width={400}
                                                                height={500}
                                                                className="product-item__img object-cover w-full"
                                                            />
                                                        )}
                                                    </Link>
                                                    {/* Badges */}
                                                    {product.badges?.length > 0 && (
                                                        <div className="product-item__badges absolute top-10 left-10 flex flex-column gap-5">
                                                            {product.badges.map((badge: string) => (
                                                                <span key={badge} className="product-badge text-xs uppercase px-10 py-5 rounded">
                                                                    {badge}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="product-item__info mt-15">
                                                    <h3 className="product-item__title heading-color fs-normal mb-5">
                                                        <Link href={`/products/${product.slug.current}`} className="product-item__title-link">
                                                            {product.title}
                                                        </Link>
                                                    </h3>
                                                    {product.vendor && (
                                                        <p className="product-item__vendor text-color fs-small-1 mb-5">{product.vendor}</p>
                                                    )}
                                                    <div className="product-item__price flex align-center gap-10">
                                                        <span className="product-item__price-current heading-color">${product.price}</span>
                                                        {product.compareAtPrice && (
                                                            <span className="product-item__price-compare text-color line-through">${product.compareAtPrice}</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {paginationType === 'default' && (
                            <div className="pagination flex justify-center gap-10 mt-40">
                                <button className="pagination__btn btn-hover">1</button>
                                <button className="pagination__btn btn-hover">2</button>
                                <button className="pagination__btn btn-hover">Next</button>
                            </div>
                        )}

                        {paginationType === 'load_more' && (
                            <div className="load-more flex justify-center mt-40">
                                <button className="load-more__btn btn btn-primary">Load More</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
