import { getProduct, getThemeSettings, getAdjacentProducts } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import ProductCollapsibles from '@/components/ProductCollapsibles';
import ProductBreadcrumb from '@/components/ProductBreadcrumb';

// Product Page with Glozin Theme Classes
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProduct(slug);
    const themeSettings = await getThemeSettings();
    const adjacentProducts = product ? await getAdjacentProducts(product._id, product._createdAt) : null;

    if (!product) {
        notFound();
    }

    // Theme feature toggles
    const enableWishlist = themeSettings?.enableWishlist ?? true;
    const enableQuickView = themeSettings?.enableQuickView ?? true;

    return (
        <div
            id={`MainProduct-${product._id}`}
            className="section sec__featured-product product__item-js"
            data-section={product._id}
            style={{ '--section-pt': '40', '--section-pb': '60' } as React.CSSProperties}
        >
            <div className="fluid_container">
                <ProductBreadcrumb
                    product={product}
                    nextProduct={adjacentProducts?.next}
                    prevProduct={adjacentProducts?.prev}
                />
                <div
                    className="flex flex-cols gap flex-wrap main-product"
                    style={{ '--col-gap': '30px', '--col-width': '50%' } as React.CSSProperties}
                >
                    {/* Product Media Gallery */}
                    {product.images && product.images.length > 0 && (() => {
                        // Filter active images and handle both old (direct image) and new (object with image) structure
                        const activeImages = product.images.filter((img: any) =>
                            img.isActive !== false
                        );
                        const getImageSrc = (img: any) => img.image ? img.image : img;
                        const getImageAlt = (img: any, fallback: string) => img.alt || fallback;

                        if (activeImages.length === 0) return null;

                        return (
                            <div className="product-detail__media col-md-w-custom w-full">
                                <div className="product__media-wrapper">
                                    {/* Main Image */}
                                    <div className="product__media-item relative">
                                        <div className="product__media product__media--main relative overflow-hidden">
                                            <Image
                                                src={urlFor(getImageSrc(activeImages[0])).url()}
                                                alt={getImageAlt(activeImages[0], product.title)}
                                                width={600}
                                                height={750}
                                                className="product__media-image w-full"
                                            />
                                        </div>
                                    </div>

                                    {/* Thumbnail Gallery */}
                                    {activeImages.length > 1 && (
                                        <div className="product__media-thumbs flex gap-10 mt-15">
                                            {activeImages.map((image: any, index: number) => (
                                                <div
                                                    key={image._key || index}
                                                    className={`product__media-thumb pointer ${index === 0 ? 'active' : ''}`}
                                                >
                                                    <Image
                                                        src={urlFor(getImageSrc(image)).width(100).url()}
                                                        alt={getImageAlt(image, `${product.title} - Thumbnail ${index + 1}`)}
                                                        width={80}
                                                        height={80}
                                                        className="product__media-thumb-image rounded border"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Wishlist Button */}
                                {enableWishlist && (
                                    <button
                                        className="product-item__button pointer hidden-md product-item__button-wishlist tooltip relative btn-hover transition bg-white rounded-50 border w-50 h-50 inline-flex content-center"
                                        data-product-id={product._id}
                                    >
                                        <svg width="14" height="13" fill="none" viewBox="0 0 14 13">
                                            <path d="M7 12.5l-1.1-1C2.6 8.7.5 6.8.5 4.5c0-1.9 1.5-3.5 3.5-3.5 1.1 0 2.2.5 3 1.4C7.8 1.5 8.9 1 10 1c2 0 3.5 1.6 3.5 3.5 0 2.3-2.1 4.2-5.4 7L7 12.5z" stroke="currentColor" fill="none" />
                                        </svg>
                                        <span className="tooltip-content invisible rounded-3 absolute pointer-none">
                                            Add to Wishlist
                                        </span>
                                    </button>
                                )}
                            </div>
                        );
                    })()}

                    {/* Product Information */}
                    <div className="product-detail__information col-md-remaining w-full">
                        <div className="sticky top-30">
                            {/* Vendor */}
                            {product.vendor && (
                                <p className="product-detail__meta-value heading-color mt-0 mb-2 no-underline">
                                    <Link href={`/collections/vendor?q=${product.vendor}`} className="hover-underline">
                                        {product.vendor}
                                    </Link>
                                </p>
                            )}

                            {/* Title */}
                            <h1 className="product-detail__title heading-letter-spacing fs-26 mt-0 mb-10">
                                {product.title}
                            </h1>

                            {/* Badges */}
                            {product.badges && product.badges.length > 0 && (
                                <div className="sale_badge mb-10">
                                    {product.badges.map((badge: string) => (
                                        <span
                                            key={badge}
                                            className="product-badge inline-block text-xs uppercase px-10 py-5 rounded mr-5"
                                        >
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Rating & Reviews */}
                            {product.rating && (
                                <div className="review_sold flex flex-wrap gap-20 align-center mb-custom lh-normal mt-custom row-gap-5" style={{ '--space-top': '2px', '--space-bottom': '13' } as React.CSSProperties}>
                                    <div className="product-rating flex align-center gap-5">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <svg
                                                key={star}
                                                width="14"
                                                height="14"
                                                viewBox="0 0 14 14"
                                                fill={star <= Math.round(product.rating) ? 'currentColor' : 'none'}
                                                stroke="currentColor"
                                                className="text-yellow-400"
                                            >
                                                <path d="M7 1l1.5 3.5L12 5l-2.5 2.5.5 4L7 10l-3 1.5.5-4L2 5l3.5-.5L7 1z" />
                                            </svg>
                                        ))}
                                        <span className="product-rating__count text-color fs-small-1">
                                            ({product.reviewCount || 0} reviews)
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Price */}
                            <div className="product-detail__price mb-10">
                                <div className="price price-large flex align-center gap-10">
                                    <span className="price__current heading-color fs-20">${product.price}</span>
                                    {product.compareAtPrice && (
                                        <span className="price__compare text-color line-through fs-normal">
                                            ${product.compareAtPrice}
                                        </span>
                                    )}
                                    {product.compareAtPrice && (
                                        <span className="price__badge primary-bg color-white px-10 py-3 rounded fs-small-1 uppercase">
                                            Sale
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Short Description */}
                            {product.shortDescription && (
                                <div className="product_detail-des mb-22">
                                    <p className="text-color">{product.shortDescription}</p>
                                </div>
                            )}

                            {/* Variant Picker */}
                            {product.options && product.options.length > 0 && (
                                <div className="product-detail__variant-picker mb-25">
                                    {product.options.map((option: any) => (
                                        <div key={option._key} className="product-option mb-15">
                                            <label className="product-option__label heading-color h6 heading-letter-spacing mb-10 block">
                                                {option.name}
                                            </label>
                                            <div className="product-option__values flex flex-wrap gap-10">
                                                {option.values?.map((value: string, idx: number) => (
                                                    <button
                                                        key={value}
                                                        className={`product-option__value btn-reset border rounded px-15 py-10 pointer transition hover-border-heading ${idx === 0 ? 'active border-heading' : ''}`}
                                                    >
                                                        {value}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Buy Buttons */}
                            <div className="product-detail__buy-buttons button-trigger__sticky mb-20">
                                <form className="product-form">
                                    <div className="product-form__quantity flex align-center gap-10 mb-15">
                                        <label className="product-form__label heading-color h6">Quantity</label>
                                        <div className="quantity-selector flex align-center border rounded">
                                            <button type="button" className="quantity-btn btn-reset w-40 h-40 flex content-center pointer">-</button>
                                            <input
                                                type="number"
                                                min="1"
                                                defaultValue="1"
                                                className="quantity-input text-center w-50 h-40 border-0"
                                            />
                                            <button type="button" className="quantity-btn btn-reset w-40 h-40 flex content-center pointer">+</button>
                                        </div>
                                    </div>
                                    <div className="product-form__buttons flex gap-10">
                                        <button
                                            type="submit"
                                            className="btn product-form__submit btn-primary relative text-center flex-1 whitespace-nowrap animation flash-move"
                                        >
                                            Add to Cart
                                        </button>
                                        <button
                                            type="button"
                                            className="btn product-form__buy-now btn-secondary relative text-center flex-1 whitespace-nowrap"
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Collapsibles - Description, Specifications, Shipping, Returns */}
                            <ProductCollapsibles
                                description={product.description}
                                specifications={product.specifications}
                                shippingAndReturns={themeSettings?.shippingAndReturns}
                                returnPolicies={themeSettings?.returnPolicies}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {product.relatedProducts && product.relatedProducts.length > 0 && (
                <div className="product-recommendations fluid_container mt-60">
                    <h2 className="h4 product-recommendations-heading heading-letter-spacing mb-30">
                        You May Also Like
                    </h2>
                    <div
                        className="grid product-grid gap row-gap-custom"
                        style={{
                            '--col-desktop': 4,
                            '--col-tablet': 3,
                            '--col-number': 2,
                            '--row-gap': '3rem',
                        } as React.CSSProperties}
                    >
                        {product.relatedProducts.map((related: any) => (
                            <div key={related._id} className="grid__item">
                                <div className="product-item">
                                    <div className="product-item__image relative overflow-hidden rounded">
                                        <Link href={`/products/${related.slug?.current}`} className="product-item__link block">
                                            {related.images?.[0] && (() => {
                                                const img = related.images[0];
                                                const imgSrc = img.image ? img.image : img;
                                                return (
                                                    <Image
                                                        src={urlFor(imgSrc).url()}
                                                        alt={related.title}
                                                        width={300}
                                                        height={375}
                                                        className="product-item__img object-cover w-full"
                                                    />
                                                );
                                            })()}
                                        </Link>
                                    </div>
                                    <div className="product-item__info mt-15">
                                        <h3 className="product-item__title heading-color fs-normal mb-5">
                                            <Link href={`/products/${related.slug?.current}`} className="product-item__title-link">
                                                {related.title}
                                            </Link>
                                        </h3>
                                        <div className="product-item__price flex align-center gap-10">
                                            <span className="product-item__price-current heading-color">${related.price}</span>
                                            {related.compareAtPrice && (
                                                <span className="product-item__price-compare text-color line-through">${related.compareAtPrice}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
