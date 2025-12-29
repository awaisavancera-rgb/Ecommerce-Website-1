'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/store/useCart';
import { X, Minus, Plus, Trash2 } from 'lucide-react';

export default function MiniCart() {
    const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCart();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    const totalPrice = getTotalPrice();
    const freeShippingThreshold = 150;
    const remainingForFreeShipping = Math.max(0, freeShippingThreshold - totalPrice);
    const progressPercentage = Math.min(100, (totalPrice / freeShippingThreshold) * 100);

    return (
        <>
            {/* Overlay */}
            <div
                className={`overlayminicart ${isOpen ? 'open' : ''}`}
                onClick={() => toggleCart(false)}
                style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    zIndex: 999,
                    opacity: isOpen ? 1 : 0,
                    visibility: isOpen ? 'visible' : 'hidden',
                    transition: 'opacity 0.3s ease, visibility 0.3s ease'
                }}
            />

            {/* Drawer */}
            <div
                id="minicart-drawer"
                className={`bls__drawer right bg-white flex flex-column fixed top-0 bottom-0`}
                style={{
                    zIndex: 1000,
                    '--tw-translate-x': isOpen ? '0%' : '100%',
                    transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    right: 0,
                    width: '100%',
                    maxWidth: '400px'
                } as React.CSSProperties}
            >
                <div className="minicart__header flex justify-between align-center px-30 py-20 border-bottom">
                    <h3 className="minicart__header-title my-0 fs-20 fw-bold tracking-wider">
                        Shopping Cart ({getTotalItems()})
                    </h3>
                    <button
                        onClick={() => toggleCart(false)}
                        className="close-cart btn-reset pointer hover-svg-zoom"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Free Shipping Progress Bar */}
                <div className="cart_shipping cart_threshold border-bottom px-30 pt-33 pb-15">
                    <div className="progress-bar cart_bar_w relative rounded-10" style={{ height: '6px', backgroundColor: '#f5f5f5', overflow: 'visible' }}>
                        <span
                            className="progress percent_shipping_bar transition relative primary-color rounded-10 block"
                            style={{ width: `${progressPercentage}%`, height: '100%', backgroundColor: 'var(--color-primary)' }}
                        >
                            <svg width="30" height="30" fill="none" className="absolute" style={{ right: '-15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)' }}>
                                <circle cx="15" cy="15" r="14.5" fill="#fff" stroke="currentColor" />
                                <path fill="currentColor" stroke="currentColor" strokeWidth=".3" d="M23.802 14.611 22.71 13.6a.643.643 0 0 1-.166-.25l-.857-2.325a1.722 1.722 0 0 0-1.607-1.12h-1.298v-.363a.59.59 0 0 0-.59-.59h-7.841a.448.448 0 0 0-.453.43.439.439 0 0 0 .438.447h7.57v3.805a.59.59 0 0 0 .59.59h3.564l1.059.953v3.554h-.96a1.894 1.894 0 0 0-3.693 0h-2.953a1.894 1.894 0 0 0-3.693 0h-1.47a.448.448 0 0 0-.452.43.438.438 0 0 0 .438.447h1.491a1.895 1.895 0 0 0 3.678 0h2.968a1.894 1.894 0 0 0 3.678 0h1.255a.59.59 0 0 0 .59-.59V15.05a.589.589 0 0 0-.195-.439Zm-5.019-1.263v-2.565h1.298a.84.84 0 0 1 .785.546l.747 2.019h-2.83Zm-5.116 6.823a1.017 1.017 0 1 1 0-2.035 1.017 1.017 0 0 1 0 2.035Zm6.646 0a1.017 1.017 0 1 1 0-2.035 1.017 1.017 0 0 1 0 2.035Z" />
                                <path fill="currentColor" stroke="currentColor" strokeWidth=".3" d="M8.47 12.283h4.974a.438.438 0 0 0 0-.878H8.47a.439.439 0 1 0 0 .878ZM13.876 14.28a.438.438 0 0 0-.439-.439H6.435a.44.44 0 1 0 0 .878h7.002a.439.439 0 0 0 .439-.44ZM11.101 16.716a.44.44 0 0 0-.438-.438H7.614a.439.439 0 0 0 0 .877h3.049a.438.438 0 0 0 .438-.439Z" />
                            </svg>
                        </span>
                    </div>
                    <div className="free-shipping-message mt-15 fs-14 text-center">
                        {remainingForFreeShipping > 0 ? (
                            <>Spend <span className="fw-bold primary-color">${remainingForFreeShipping.toFixed(2)}</span> more to enjoy <span className="fw-bold primary-color">Free shipping!</span></>
                        ) : (
                            <span className="fw-bold primary-color">Congratulations! You've got free shipping!</span>
                        )}
                    </div>
                </div>

                <div className="minicart-body flex-1 overflow-y-auto custom-scrollbar px-30 py-20">
                    {items.length === 0 ? (
                        <div className="cart-empty text-center h-full flex flex-column items-center justify-center">
                            <div className="mb-20">
                                <svg width="70" height="78" fill="none">
                                    <path fill="#888" fillRule="evenodd" d="m2.357 32.177.732 3.764a1.13 1.13 0 1 1-2.216.433L.14 32.609c-.891-4.581 2.577-8.87 7.23-8.87H62.63c4.597 0 8.053 4.194 7.254 8.738l-6.933 39.386C62.329 75.406 59.278 78 55.698 78H15.73c-3.438 0-6.41-2.398-7.179-5.767l-1.08-4.735a1.129 1.129 0 1 1 2.201-.504l1.08 4.735c.538 2.355 2.607 4.01 4.978 4.01h39.968c2.468 0 4.594-1.79 5.03-4.268l6.933-39.386C68.22 28.899 65.798 26 62.63 26H7.37c-3.206 0-5.638 2.965-5.013 6.177Z" clipRule="evenodd" />
                                    <path fill="#888" d="M32.633 2.802a1.805 1.805 0 0 0-.489-2.496 1.786 1.786 0 0 0-2.485.49L11.027 28.684a1.805 1.805 0 0 0 .489 2.497A1.786 1.786 0 0 0 14 30.689L32.633 2.802ZM56.038 30.501a1.786 1.786 0 0 0 2.447-.657c.495-.86.203-1.96-.654-2.458L35.096 14.172a1.786 1.786 0 0 0-2.447.656c-.495.86-.203 1.96.654 2.459L56.038 30.5Z" />
                                    <path fill="#888" fillRule="evenodd" d="M35.012 53.02c-.298.07-.663.362-.897.674-.514.683-1.412.76-2.008.17-.595-.588-.662-1.62-.148-2.303.477-.635 1.358-1.48 2.488-1.742a2.917 2.917 0 0 1 1.943.207c.67.319 1.247.882 1.727 1.643.46.731.319 1.752-.318 2.281-.637.53-1.527.366-1.988-.365-.237-.375-.42-.498-.51-.54a.412.412 0 0 0-.29-.025Z" clipRule="evenodd" />
                                    <path fill="#888" d="M25.402 47.478a1.695 1.695 0 1 0-.002-3.389 1.695 1.695 0 0 0 .003 3.39ZM44.596 47.478c.936 0 1.693-.759 1.693-1.695a1.694 1.694 0 1 0-3.387 0c0 .936.758 1.695 1.694 1.695Z" />
                                </svg>
                            </div>
                            <h3 className="fs-18 fw-bold mb-10">Your cart is currently empty!.</h3>
                            <p className="text-gray-500 mb-25 max-w-custom mx-auto" style={{ '--max-width': '85%' } as React.CSSProperties}>
                                You may check out all the available products and buy some in the shop.
                            </p>
                            <button
                                onClick={() => toggleCart(false)}
                                className="btn-primary px-30 py-12 rounded-5 uppercase tracking-wider fs-14 fw-bold"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="items">
                            {items.map((item) => (
                                <div
                                    key={`${item.id}-${item.variant?.option || ''}`}
                                    className="cart-item flex mb-20 pb-20 gap-15 border-bottom-dashed"
                                >
                                    <div className="minicart__product__image global-media-settings w-custom fs-0 relative" style={{ '--custom-width': '9rem' } as React.CSSProperties}>
                                        <Link href={`/products/${item.id}`} className="rounded-5 fs-0 block overflow-hidden" onClick={() => toggleCart(false)}>
                                            {item.image ? (
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    width={90}
                                                    height={110}
                                                    className="rounded-5 object-cover"
                                                />
                                            ) : (
                                                <div className="placeholder-image bg-gray-100 w-full h-full rounded-5" />
                                            )}
                                        </Link>
                                    </div>

                                    <div className="minicart__product-info flex-1 relative flex flex-column justify-between">
                                        <div>
                                            <h3 className="minicart__product-name my-0 text-size mb-5">
                                                <Link href={`/products/${item.id}`} className="no-underline heading-color fs-15 fw-bold" onClick={() => toggleCart(false)}>
                                                    {item.title}
                                                </Link>
                                            </h3>

                                            {item.variant && (
                                                <div className="minicart__item-variant cart-options flex flex-wrap mb-10">
                                                    <div className="product-option dark-grey fs-small">
                                                        <span className="label">{item.variant.name}: </span>
                                                        <span className="uppercase-first-letter inline-block">{item.variant.option}</span>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="minicart__item-prices">
                                                <span className="minicart__item-price minicart__item-regular-price heading_weight primary-color fs-14 fw-bold">
                                                    ${item.price.toFixed(2)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-end mt-10">
                                            <div className="quantity rounded-3 border inline-flex text-center grey-bg">
                                                <button
                                                    className="quantity__button pointer border-0 w-custom grey-bg inline-flex content-center items-center justify-center p-5"
                                                    type="button"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant?.option)}
                                                    style={{ '--custom-width': '3rem' } as React.CSSProperties}
                                                >
                                                    <Minus size={12} />
                                                </button>
                                                <input
                                                    className="quantity-input bg-unset text-center appearance-none p-0 w-custom border-0"
                                                    type="number"
                                                    value={item.quantity}
                                                    readOnly
                                                    style={{ '--custom-width': '3.8rem', width: '3.8rem' } as React.CSSProperties}
                                                />
                                                <button
                                                    className="quantity__button pointer border-0 w-custom grey-bg inline-flex content-center items-center justify-center p-5"
                                                    type="button"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant?.option)}
                                                    style={{ '--custom-width': '3rem' } as React.CSSProperties}
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id, item.variant?.option)}
                                                className="minicart__item-remove cart-remove button--tertiary relative text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {items.length > 0 && (
                    <div className="cart-footer drawer-bottom cart__ctas px-30 pt-20 pb-30 grey-bg border-top">
                        <div className="subtotal flex gap-10 justify-between align-center mb-20">
                            <h5 className="heading-color my-0 fs-16 fw-bold uppercase tracking-wider">Subtotal</h5>
                            <span className="subtotal-price h5 my-5 fs-20 fw-bold">
                                ${getTotalPrice().toFixed(2)}
                            </span>
                        </div>
                        <div className="flex flex-col gap-10">
                            <Link
                                href="/cart"
                                className="action block btn-outline w-full text-center no-underline viewcart py-12 rounded-5 fw-bold uppercase tracking-wider fs-14"
                                onClick={() => toggleCart(false)}
                            >
                                View Cart
                            </Link>
                            <button
                                className="btn-primary w-full btn-checkout py-12 rounded-5 fw-bold uppercase tracking-wider fs-14"
                            >
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
