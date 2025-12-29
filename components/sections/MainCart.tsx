'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/store/useCart';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

interface MainCartProps {
    settings?: {
        showVendor?: boolean;
        showCartNote?: boolean;
        sectionWidth?: string;
    };
}

export default function MainCart({ settings }: MainCartProps) {
    const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCart();
    const [isMounted, setIsMounted] = useState(false);

    const showVendor = settings?.showVendor ?? true;
    const showCartNote = settings?.showCartNote ?? true;
    const sectionWidth = settings?.sectionWidth || 'container';

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    if (items.length === 0) {
        return (
            <section className="section page-cart py-100">
                <div className="container text-center">
                    <div className="flex flex-col items-center justify-center max-w-[500px] mx-auto">
                        <div className="mb-30 text-gray-200">
                            <ShoppingBag size={120} strokeWidth={1} />
                        </div>
                        <h1 className="fs-40 fw-bold mb-20">Your cart is empty</h1>
                        <p className="text-gray-500 fs-18 mb-40">
                            Before proceed to checkout you must add some products to your shopping cart.
                            You will find a lot of interesting products on our "Shop" page.
                        </p>
                        <Link href="/" className="btn-primary px-50 py-15 rounded-5 uppercase tracking-wider fs-16 fw-bold">
                            Return to Shop
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="section page-cart bls-image-js py-50">
            <div className={sectionWidth}>
                <div className="page-title text-center mb-50">
                    <h1 className="fs-40 fw-bold">Your Shopping Cart</h1>
                </div>

                <div className="main-cart flex flex-wrap flex-1025-nowrap gap-40 justify-between">
                    <div className="cart-left w-full col-1025-remaining">
                        <div className="cart-items-wrapper">
                            <table className="cart-items w-full border-0">
                                <thead className="hidden-on-small">
                                    <tr>
                                        <th className="text-start border-bottom pb-15" colSpan={2}>Product</th>
                                        <th className="text-start border-bottom pb-15">Price</th>
                                        <th className="text-start border-bottom pb-15">Quantity</th>
                                        <th className="text-end border-bottom pb-15">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => (
                                        <tr key={`${item.id}-${item.variant?.option || ''}`} className="cart-item border-bottom">
                                            <td className="py-20 w-24">
                                                <div className="relative w-100 h-120 bg-gray-50 rounded-5 overflow-hidden">
                                                    {item.image ? (
                                                        <Image
                                                            src={item.image}
                                                            alt={item.title}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                            No Image
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="py-20 px-20">
                                                <div className="cart-info">
                                                    <h3 className="fs-18 fw-bold mb-5">
                                                        <Link href={`/products/${item.id}`}>{item.title}</Link>
                                                    </h3>
                                                    {item.variant && (
                                                        <p className="fs-14 text-gray-500 mb-10">
                                                            {item.variant.name}: {item.variant.option}
                                                        </p>
                                                    )}
                                                    <button
                                                        onClick={() => removeItem(item.id, item.variant?.option)}
                                                        className="text-red-500 fs-14 flex items-center gap-5 hover:underline"
                                                    >
                                                        <Trash2 size={14} /> Remove
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="py-20 fs-16">${item.price.toFixed(2)}</td>
                                            <td className="py-20">
                                                <div className="quantity-input border inline-flex rounded-5 overflow-hidden items-center">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant?.option)}
                                                        className="px-15 py-10 hover:bg-gray-100 transition-colors"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="w-40 text-center fs-16 fw-bold">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant?.option)}
                                                        className="px-15 py-10 hover:bg-gray-100 transition-colors"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="py-20 text-end fw-bold fs-18">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {showCartNote && (
                            <div className="cart-note mt-40">
                                <h3 className="fs-18 fw-bold mb-15">Add a note to your order</h3>
                                <textarea
                                    className="w-full border p-15 rounded-5 outline-none focus:border-black transition-colors min-h-[120px]"
                                    placeholder="Special instructions for seller..."
                                ></textarea>
                            </div>
                        )}
                    </div>

                    <div className="cart-right w-full col-1025-w-custom mt-15">
                        <div className="sticky top-30">
                            <div className="cart-summary grey-bg p-30 rounded-5 border">
                                <h3 className="fs-22 fw-bold mb-25">Order Summary</h3>
                                <div className="flex justify-between mb-15 fs-16">
                                    <span>Subtotal ({getTotalItems()} items)</span>
                                    <span className="fw-bold">${getTotalPrice().toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between mb-15 fs-16">
                                    <span>Shipping</span>
                                    <span className="text-green-600 fw-bold">Free</span>
                                </div>
                                <div className="border-top pt-20 mt-20 flex justify-between mb-30">
                                    <span className="fs-22 fw-bold">Total</span>
                                    <span className="fs-24 fw-bold text-primary">${getTotalPrice().toFixed(2)}</span>
                                </div>
                                <button className="btn btn-primary w-full py-18 rounded-5 fw-bold uppercase tracking-wider mb-15 fs-16">
                                    Proceed to Checkout
                                </button>
                                <div className="flex flex-col gap-10 mt-20">
                                    <p className="fs-13 text-center text-gray-500">
                                        Taxes and shipping calculated at checkout
                                    </p>
                                    <div className="flex justify-center gap-10 opacity-50 grayscale">
                                        {/* Payment icons could go here */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
