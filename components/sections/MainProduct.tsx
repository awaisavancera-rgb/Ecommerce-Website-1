'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity';
import { Minus, Plus, Share2, HelpCircle, GitCompare } from 'lucide-react';
import { useCart } from '@/lib/store/useCart';
import ProductCollapsibles from '@/components/ProductCollapsibles';

interface MainProductProps {
    product: any;
    layout?: {
        desktopLayout?: 'thumbnail_left' | 'thumbnail_right' | 'thumbnail_bottom' | 'no_thumbnail' | 'grid_1_column' | 'grid_2_column' | 'stack';
        enableSticky?: boolean;
        sectionWidth?: 'container' | 'fluid_container' | 'stretch_width' | 'full_width';
        desktopMediaWidth?: number;
        imageZoom?: 'no_zoom' | 'open_lightbox' | 'inner_zoom_circle' | 'inner_zoom_square' | 'external_zoom';
    };
    blocks?: any[];
    themeSettings?: any;
}

export default function MainProduct({
    product,
    layout = {},
    blocks = [],
    themeSettings = {}
}: MainProductProps) {
    const {
        desktopLayout = 'thumbnail_left',
        enableSticky = true,
        sectionWidth = 'container',
        desktopMediaWidth = 50,
        imageZoom = 'open_lightbox'
    } = layout;

    const [quantity, setQuantity] = useState(1);
    const { addItem, toggleCart } = useCart();

    // Countdown Timer State
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const target = new Date().getTime() + 100000000; // Mock target date
            const distance = target - now;

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Initialize selected options with the first value of each option
    const initialOptions = useMemo(() => {
        const options: Record<string, string> = {};
        if (product?.options && Array.isArray(product.options)) {
            product.options.forEach((opt: any) => {
                if (opt.name && opt.values?.[0]) {
                    options[opt.name] = opt.values[0];
                }
            });
        }
        return options;
    }, [product?.options]);

    const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(initialOptions);

    // Find the matching variant based on selected options
    const selectedVariant = useMemo(() => {
        if (!product?.variants || !Array.isArray(product.variants) || product.variants.length === 0) return null;

        return product.variants.find((variant: any) => {
            if (!variant.options || !Array.isArray(variant.options)) return false;
            return variant.options.every((opt: any) => selectedOptions[opt.name] === opt.value);
        }) || product.variants[0];
    }, [product?.variants, selectedOptions]);

    const currentPrice = selectedVariant?.price || product?.price || 0;
    const currentComparePrice = selectedVariant?.compareAtPrice || product?.compareAtPrice;

    const getImageSrc = (img: any) => img?.image ? img.image : img;

    const handleAddToCart = () => {
        if (!product) return;

        addItem({
            id: product._id || (product.title ? product.title.toLowerCase().replace(/\s+/g, '-') : 'product'),
            title: product.title || 'Product',
            price: currentPrice,
            image: product.images?.[0] ? urlFor(getImageSrc(product.images[0])).url() : '',
            quantity: quantity,
            variant: selectedVariant ? {
                name: selectedVariant.title || 'Default',
                option: selectedVariant.options?.map((o: any) => `${o.name}: ${o.value}`).join(', ') || ''
            } : undefined
        });
        toggleCart(true);
    };

    if (!product) return null;

    const activeImages = Array.isArray(product.images)
        ? product.images.filter((img: any) => img.isActive !== false)
        : [];

    const sectionWidthClass = sectionWidth === 'fluid_container' ? 'fluid_container' :
        sectionWidth === 'full_width' ? 'full_width' :
            sectionWidth === 'stretch_width' ? 'stretch_width' : 'container';

    return (
        <div
            className="section sec__main-product product__item-js color-scheme-1 gradient"
            data-desktop-layout={desktopLayout}
            data-zoom={imageZoom}
        >
            <div className={sectionWidthClass}>
                <div
                    className="flex flex-cols gap flex-wrap main-product"
                    style={{ '--col-gap': '30px', '--col-width': `${desktopMediaWidth}%` } as React.CSSProperties}
                >
                    {/* Product Media */}
                    <div className="product-detail__media col-md-w-custom w-full">
                        {activeImages.length > 0 ? (
                            <div className={`media-gallery ${desktopLayout}`}>
                                <div className="media-main-swiper mb-15">
                                    <div className="media-gallery__image relative aspect-[4/5] overflow-hidden rounded-5">
                                        <Image
                                            src={urlFor(getImageSrc(activeImages[0])).url()}
                                            alt={product.title || 'Product Image'}
                                            fill
                                            className="object-cover w-full h-full"
                                            priority
                                        />
                                        {imageZoom !== 'no_zoom' && (
                                            <div className="zoom_light_box">
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                    <path d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                {activeImages.length > 1 && (
                                    <div className="media-thumb-swiper flex gap-10">
                                        {activeImages.slice(0, 5).map((img: any, idx: number) => (
                                            <div key={idx} className={`media-gallery__thumb w-80 h-100 relative rounded-5 overflow-hidden border ${idx === 0 ? 'swiper-slide-thumb-active' : ''}`}>
                                                <Image
                                                    src={urlFor(getImageSrc(img)).width(100).url()}
                                                    alt={`${product.title} - ${idx}`}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="placeholder-image bg-gray-100 aspect-[4/5] rounded-5 flex items-center justify-center">
                                No Image
                            </div>
                        )}
                    </div>

                    {/* Product Information */}
                    <div className="product-detail__information col-md-remaining w-full">
                        <div className={enableSticky ? 'sticky top-30' : ''}>
                            {blocks?.map((block, index) => {
                                switch (block._type) {
                                    case 'badgesBlock':
                                        return block.showSaleBadge && Array.isArray(product.badges) && product.badges.length > 0 ? (
                                            <div key={index} className="product__badges flex flex-wrap gap-10 mb-10">
                                                {product.badges.map((badge: string) => (
                                                    <div key={badge} className="product-badge inline-block text-xs uppercase px-10 py-5 rounded bg-primary color-white fw-bold">
                                                        {badge}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : null;
                                    case 'titleBlock':
                                        return (
                                            <div key={index} className="mb-10">
                                                {block.showVendor && product.vendor && (
                                                    <p className="product-detail__meta-value heading-color mt-0 mb-5 no-underline fs-small">
                                                        <Link href={`/collections/vendor?q=${product.vendor}`} className="hover-underline text-gray-500">
                                                            {product.vendor}
                                                        </Link>
                                                    </p>
                                                )}
                                                <h1 className="product-detail__title heading-letter-spacing fs-32 mt-0 mb-10">
                                                    {product.title}
                                                </h1>
                                            </div>
                                        );
                                    case 'ratingBlock':
                                        return block.showRating && product.rating ? (
                                            <div key={index} className="review_sold flex flex-wrap gap-20 align-center mb-15 lh-normal">
                                                <div className="product-rating flex align-center gap-5">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <svg
                                                            key={star}
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 14 14"
                                                            fill={star <= Math.round(product.rating || 0) ? 'currentColor' : 'none'}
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
                                        ) : null;
                                    case 'priceBlock':
                                        return (
                                            <div key={index} className="product-detail__price mb-20">
                                                <div className="price price-large flex items-center gap-10">
                                                    <span className="price-item price-item--regular fs-24 fw-bold">
                                                        ${currentPrice}
                                                    </span>
                                                    {block.showComparePrice && currentComparePrice && (
                                                        <span className="price-item price-item--last text-gray-400 line-through fs-18">
                                                            ${currentComparePrice}
                                                        </span>
                                                    )}
                                                    {block.showComparePrice && currentComparePrice && (
                                                        <span className="price__badge bg-red-600 text-white px-10 py-3 rounded fs-small-1 uppercase fw-bold">
                                                            Sale
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    case 'shortDescriptionBlock':
                                        return block.showShortDesc && product.shortDescription ? (
                                            <div key={index} className="product_detail-des mb-22">
                                                <p className="text-color text-gray-600">{product.shortDescription}</p>
                                            </div>
                                        ) : null;
                                    case 'deliveryInfoBlock':
                                        return block.showDeliveryInfo ? (
                                            <div key={index} className="delivery-return vertical flex flex-wrap flex-md-nowrap px-20 py-15 border text-center mb-20 rounded-5">
                                                <div className="delivery flex py-10 flex-1 align-center gap-10 border-b md:border-b-0 md:border-r">
                                                    <svg width="25" height="25" fill="none" viewBox="0 0 25 25">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14.501h1c1.1 0 2-.9 2-2v-10H6c-1.5 0-2.81.83-3.49 2.05"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2 17.501c0 1.66 1.34 3 3 3h1c0-1.1.9-2 2-2s2 .9 2 2h4c0-1.1.9-2 2-2s2 .9 2 2h1c1.66 0 3-1.34 3-3v-3h-3c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h1.29l-1.71-2.99a2.016 2.016 0 0 0-1.74-1.01H15v7c0 1.1-.9 2-2 2h-1"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 22.501a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM16 22.501a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM22 12.501v2h-3c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h1.29l1.71 3ZM2 8.501h6M2 11.501h4M2 14.501h2"></path>
                                                    </svg>
                                                    <div className="text-left">
                                                        <p className="m-0 fs-small">Estimate delivery times: <strong>3-5 days.</strong></p>
                                                    </div>
                                                </div>
                                                <div className="return flex py-10 flex-1 align-center gap-10 pl-md-20">
                                                    <svg viewBox="0 0 32 32" width="25" fill="none">
                                                        <path d="M20.249 15.55v-4.575L8.386 4.125" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                                        <path d="M2.962 8.3 14 14.687l10.962-6.35M14 26.013V14.675" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                                        <path d="M11.412 2.1 4.737 5.813c-1.512.837-2.75 2.937-2.75 4.662v7.063c0 1.724 1.238 3.825 2.75 4.662l6.675 3.713c1.425.787 3.763.787 5.188 0l6.675-3.713c1.512-.837 2.75-2.938 2.75-4.662v-7.063c0-1.725-1.238-3.825-2.75-4.662L16.6 2.1c-1.438-.8-3.763-.8-5.188 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                                    </svg>
                                                    <div className="text-left">
                                                        <p className="m-0 fs-small">Free shipping & returns: <strong>Over $150.</strong></p>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : null;
                                    case 'liveViewBlock':
                                        return block.showLiveView ? (
                                            <div key={index} className="live_view flex flex-wrap gap-10 align-center mb-20">
                                                <div className="w-10 h-10 rounded-50 bg-green-500 animate-pulse"></div>
                                                <div className="live-view-text heading-color lh-normal fs-small">
                                                    26 peoples are viewing this right now
                                                </div>
                                            </div>
                                        ) : null;
                                    case 'countdown_timer':
                                        return (
                                            <div key={index} className="countdown-timer mb-25 p-15 border rounded-5 bg-gray-50">
                                                <p className="mb-10 fs-small fw-bold text-center uppercase tracking-wider">🔥 Hurry Up! Sale ends in:</p>
                                                <div className="flex justify-center gap-15 text-center">
                                                    <div className="timer-item">
                                                        <span className="fs-20 fw-bold block">{timeLeft.days}</span>
                                                        <span className="fs-10 uppercase text-gray-500">Days</span>
                                                    </div>
                                                    <div className="timer-item">
                                                        <span className="fs-20 fw-bold block">{timeLeft.hours}</span>
                                                        <span className="fs-10 uppercase text-gray-500">Hrs</span>
                                                    </div>
                                                    <div className="timer-item">
                                                        <span className="fs-20 fw-bold block">{timeLeft.minutes}</span>
                                                        <span className="fs-10 uppercase text-gray-500">Mins</span>
                                                    </div>
                                                    <div className="timer-item">
                                                        <span className="fs-20 fw-bold block">{timeLeft.seconds}</span>
                                                        <span className="fs-10 uppercase text-gray-500">Secs</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    case 'variantPickerBlock':
                                        return Array.isArray(product.options) && product.options.length > 0 ? (
                                            <div key={index} className="product-detail__variant-picker mb-25">
                                                {product.options.map((option: any, oIdx: number) => {
                                                    const isColor = option.name?.toLowerCase() === 'color';
                                                    return (
                                                        <div key={oIdx} className="mb-15">
                                                            <div className="flex justify-between mb-5">
                                                                <p className="fw-bold m-0 fs-small">{option.name}: <span className="fw-normal text-gray-500">{selectedOptions[option.name]}</span></p>
                                                                {block.showSizeGuide && option.name?.toLowerCase() === 'size' && (
                                                                    <button className="underline text-xs hover:text-black">
                                                                        Size guide
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div className="flex gap-10 flex-wrap">
                                                                {Array.isArray(option.values) && option.values.map((val: string, vIdx: number) => {
                                                                    if (isColor) {
                                                                        return (
                                                                            <button
                                                                                key={vIdx}
                                                                                onClick={() => setSelectedOptions(prev => ({ ...prev, [option.name]: val }))}
                                                                                className={`w-38 h-38 rounded-full border-2 transition-all p-3 flex items-center justify-center ${selectedOptions[option.name] === val ? 'border-black' : 'border-transparent hover:border-gray-300'}`}
                                                                                title={val}
                                                                            >
                                                                                <span
                                                                                    className="block w-full h-full rounded-full border border-gray-200"
                                                                                    style={{ backgroundColor: val.toLowerCase() }}
                                                                                ></span>
                                                                            </button>
                                                                        );
                                                                    }
                                                                    return (
                                                                        <button
                                                                            key={vIdx}
                                                                            onClick={() => setSelectedOptions(prev => ({ ...prev, [option.name]: val }))}
                                                                            className={`border px-15 py-8 rounded-5 transition-all text-sm min-w-[45px] ${selectedOptions[option.name] === val ? 'border-black bg-black text-white' : 'hover:border-black'}`}
                                                                        >
                                                                            {val}
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : null;
                                    case 'addonsBlock':
                                        return (
                                            <div key={index} className="product-addons flex flex-wrap gap-20 align-center pb-20 mb-20 border-bottom">
                                                {block.showCompareColor && (
                                                    <button className="product-addons__btn pointer inline-flex align-center gap-5 fs-small hover:underline">
                                                        <GitCompare size={16} /> Compare colors
                                                    </button>
                                                )}
                                                {block.showAskQuestion && (
                                                    <button className="product-addons__btn pointer inline-flex align-center gap-5 fs-small hover:underline">
                                                        <HelpCircle size={16} /> Ask a question
                                                    </button>
                                                )}
                                                {block.showShare && (
                                                    <button className="product-addons__btn pointer inline-flex align-center gap-5 fs-small hover:underline">
                                                        <Share2 size={16} /> Share
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    case 'stockCountdownBlock':
                                        return block.showStockCountdown ? (
                                            <div key={index} className="stock-countdown mb-25">
                                                <div className="product_progress_countdown">
                                                    <p className="mb-10 fs-small">
                                                        Hurry up! Only <span className="count text-red-600 fw-bold">10 item(s)</span> left in stock
                                                    </p>
                                                    <div className="progressbar h-5 bg-gray-200 rounded relative overflow-hidden">
                                                        <div className="progressbar-stock block absolute inset-0" style={{ width: '33.33%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : null;
                                    case 'buyButtonsBlock':
                                        return (
                                            <div key={index} className="product-detail__buy-buttons mb-20">
                                                <div className="flex items-center gap-15 mb-15 flex-wrap">
                                                    <div className="flex items-center border rounded-5 px-10 py-8 min-w-[120px] justify-between h-50">
                                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-black p-5">
                                                            <Minus size={16} />
                                                        </button>
                                                        <span className="fs-16 fw-bold">{quantity}</span>
                                                        <button onClick={() => setQuantity(quantity + 1)} className="hover:text-black p-5">
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={handleAddToCart}
                                                        className="btn btn-primary flex-1 py-12 rounded-5 fw-bold uppercase tracking-wider min-w-[150px] h-50"
                                                    >
                                                        Add to Cart
                                                    </button>
                                                </div>
                                                {block.showDynamicCheckout && (
                                                    <button className="btn btn-secondary w-full py-12 rounded-5 fw-bold uppercase tracking-wider mb-15 h-50">
                                                        Buy it now
                                                    </button>
                                                )}
                                                <div className="flex gap-15">
                                                    {block.showWishlist && (
                                                        <button className="flex-1 border py-10 rounded-5 fs-small flex items-center justify-center gap-10 hover:bg-gray-50 h-45">
                                                            <svg width="14" height="13" fill="none"><path d="M7 12.5l-1-1C2.5 8.5 0 6 0 3.5 0 1.5 1.5 0 3.5 0 5 0 6.5 1 7 2.5 7.5 1 9 0 10.5 0 12.5 0 14 1.5 14 3.5c0 2.5-2.5 5-6 8l-1 1z" stroke="currentColor" fill="none" /></svg>
                                                            Wishlist
                                                        </button>
                                                    )}
                                                    {block.showCompare && (
                                                        <button className="flex-1 border py-10 rounded-5 fs-small flex items-center justify-center gap-10 hover:bg-gray-50 h-45">
                                                            <svg width="14" height="14" fill="none"><path d="M2 10h3v3H2v-3zm0-7h3v5H2V3zm6 4h3v6H8V7zm0-4h3v2H8V3z" stroke="currentColor" /></svg>
                                                            Compare
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    case 'metaBlock':
                                        return (
                                            <div key={index} className="product-detail__meta list-none p-0 mt-0 mb-20 fs-small">
                                                {block.showSku && product.sku && (
                                                    <div className="mb-5 flex items-center">
                                                        <span className="product-detail__meta-label fw-bold mr-10 text-gray-500">Sku:</span>
                                                        <span className="heading-color">{product.sku}</span>
                                                    </div>
                                                )}
                                                {block.showCollections && (
                                                    <div className="mb-5 flex items-center">
                                                        <span className="product-detail__meta-label fw-bold mr-10 text-gray-500">Collections:</span>
                                                        <Link href="/collections/all" className="hover:underline">All Products</Link>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    case 'trustBadgeBlock':
                                        return block.showTrustBadge ? (
                                            <div key={index} className="trust-badge mb-35">
                                                <div className="trust-badge__message fs-small fw-bold mb-10">
                                                    Guarantee Safe Checkout:
                                                </div>
                                                <div className="trust-badge__image max-w-[340px]">
                                                    <Image
                                                        src="https://cdn.shopify.com/s/files/1/0665/6580/0183/files/payment.png?v=1713361222&width=676"
                                                        alt="payment methods"
                                                        width={676}
                                                        height={44}
                                                        className="w-full h-auto"
                                                    />
                                                </div>
                                            </div>
                                        ) : null;
                                    case 'descriptionBlock':
                                        return (
                                            <div key={index} className="product-collapsibles-wrapper mb-30">
                                                <ProductCollapsibles
                                                    description={product.description}
                                                    specifications={product.specifications}
                                                    shippingAndReturns={themeSettings?.shippingAndReturns}
                                                    returnPolicies={themeSettings?.returnPolicies}
                                                />
                                            </div>
                                        );
                                    default:
                                        return null;
                                }
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
