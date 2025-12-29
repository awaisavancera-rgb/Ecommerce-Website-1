'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import { useCart } from '@/lib/store/useCart';
import { Minus, Plus } from 'lucide-react';

interface MainProductProps {
    product: {
        id?: string;
        title: string;
        vendor?: string;
        price: string;
        comparePrice?: string;
        description?: string;
        images?: any[];
        variants?: any[];
    };
    layout?: {
        desktopLayout?: string;
        enableSticky?: boolean;
    };
    blocks?: any[];
}

export default function MainProduct({ product, layout, blocks }: MainProductProps) {
    const desktopLayout = layout?.desktopLayout || 'thumbnail_left';
    const enableSticky = layout?.enableSticky ?? true;
    const { addItem, toggleCart } = useCart();

    const [selectedVariant, setSelectedVariant] = useState<any>(
        product.variants?.[0] ? { name: product.variants[0].name, option: product.variants[0].options?.[0] } : null
    );
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        const priceNum = parseFloat(product.price.replace(/[^0-9.-]+/g, ""));
        addItem({
            id: product.id || product.title.toLowerCase().replace(/\s+/g, '-'),
            title: product.title,
            price: priceNum,
            image: product.images?.[0] ? urlFor(product.images[0]).url() : '',
            quantity: quantity,
            variant: selectedVariant
        });
        toggleCart(true);
    };

    return (
        <section className="section sec__featured-product product__item-js color-default gradient">
            <div className="container">
                <div className="flex flex-cols gap flex-wrap main-product" style={{ gap: '30px' }}>
                    {/* Media Gallery */}
                    <div className="product-detail__media col-md-w-custom w-full" style={{ flex: '0 0 50%' }}>
                        <div className={`media-gallery block ${enableSticky ? 'sticky top-30' : ''}`}>
                            <div className="media-main-swiper">
                                {product.images && product.images.length > 0 ? (
                                    <div className="product-image-main">
                                        <Image
                                            src={urlFor(product.images[0]).url()}
                                            alt={product.title}
                                            width={800}
                                            height={1000}
                                            className="w-full h-auto rounded-5"
                                        />
                                    </div>
                                ) : (
                                    <div className="placeholder-image bg-gray-100 aspect-[4/5] rounded-5 flex items-center justify-center">
                                        No Image
                                    </div>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {product.images && product.images.length > 1 && (
                                <div className="media-thumb-swiper mt-10">
                                    <div className="flex gap-10 overflow-x-auto pb-2">
                                        {product.images.map((img: any, index: number) => (
                                            <div key={index} className="w-20 h-20 flex-shrink-0 border rounded overflow-hidden">
                                                <Image
                                                    src={urlFor(img).url()}
                                                    alt={`${product.title} - ${index}`}
                                                    width={100}
                                                    height={120}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="product-detail__information col-md-remaining w-full" style={{ flex: '1' }}>
                        <div className={enableSticky ? 'sticky top-30' : ''}>
                            {blocks?.map((block, index) => {
                                switch (block._type) {
                                    case 'titleBlock':
                                        return (
                                            <div key={index} className="mb-10">
                                                {block.showVendor && product.vendor && (
                                                    <p className="product-detail__meta-value heading-color mt-0 mb-2 no-underline">
                                                        {product.vendor}
                                                    </p>
                                                )}
                                                <h1 className="product-detail__title heading-letter-spacing fs-26 mt-0 mb-10">
                                                    {product.title}
                                                </h1>
                                            </div>
                                        );
                                    case 'priceBlock':
                                        return (
                                            <div key={index} className="product-detail__price mb-10">
                                                <div className="price price-large flex items-center gap-10">
                                                    <span className="price-item price-item--regular fs-24 fw-bold">
                                                        {product.price}
                                                    </span>
                                                    {product.comparePrice && (
                                                        <span className="price-item price-item--last text-gray-400 line-through fs-18">
                                                            {product.comparePrice}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    case 'descriptionBlock':
                                        return (
                                            <div key={index} className="product_detail-des mb-22 rich-text">
                                                {product.description}
                                            </div>
                                        );
                                    case 'variantPickerBlock':
                                        return (
                                            <div key={index} className="product-detail__variant-picker mb-25">
                                                {product.variants?.map((variant: any, vIdx: number) => (
                                                    <div key={vIdx} className="mb-15">
                                                        <p className="fw-bold mb-5">{variant.name}: <span className="fw-normal text-gray-500">{selectedVariant?.name === variant.name ? selectedVariant.option : ''}</span></p>
                                                        <div className="flex gap-10 flex-wrap">
                                                            {variant.options?.map((opt: string, oIdx: number) => (
                                                                <button
                                                                    key={oIdx}
                                                                    onClick={() => setSelectedVariant({ name: variant.name, option: opt })}
                                                                    className={`border px-15 py-8 rounded-5 transition-all ${selectedVariant?.name === variant.name && selectedVariant?.option === opt ? 'border-black bg-black text-white' : 'hover:border-black'}`}
                                                                >
                                                                    {opt}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    case 'buyButtonsBlock':
                                        return (
                                            <div key={index} className="product-detail__buy-buttons mb-20">
                                                <div className="flex items-center gap-15 mb-20">
                                                    <div className="flex items-center border rounded-5 px-10 py-8 min-w-[120px] justify-between">
                                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-primary">
                                                            <Minus size={18} />
                                                        </button>
                                                        <span className="fs-16 fw-bold">{quantity}</span>
                                                        <button onClick={() => setQuantity(quantity + 1)} className="hover:text-primary">
                                                            <Plus size={18} />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={handleAddToCart}
                                                        className="btn btn-primary flex-1 py-12 rounded-5 fw-bold uppercase tracking-wider"
                                                    >
                                                        Add to Cart
                                                    </button>
                                                </div>
                                                <button className="btn btn-secondary w-full py-12 rounded-5 fw-bold uppercase tracking-wider">
                                                    Buy it now
                                                </button>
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
        </section>
    );
}
