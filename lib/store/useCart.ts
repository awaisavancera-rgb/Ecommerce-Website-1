import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: string;
    title: string;
    price: number;
    image: string;
    quantity: number;
    variant?: {
        name: string;
        option: string;
    };
}

interface CartStore {
    items: CartItem[];
    isOpen: boolean;
    addItem: (item: CartItem) => void;
    removeItem: (id: string, variantOption?: string) => void;
    updateQuantity: (id: string, quantity: number, variantOption?: string) => void;
    clearCart: () => void;
    toggleCart: (open?: boolean) => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            addItem: (newItem) => {
                const currentItems = get().items;
                const existingItemIndex = currentItems.findIndex(
                    (item) => item.id === newItem.id && item.variant?.option === newItem.variant?.option
                );

                if (existingItemIndex > -1) {
                    const updatedItems = [...currentItems];
                    updatedItems[existingItemIndex].quantity += newItem.quantity;
                    set({ items: updatedItems });
                } else {
                    set({ items: [...currentItems, newItem] });
                }
            },
            removeItem: (id, variantOption) => {
                set({
                    items: get().items.filter(
                        (item) => !(item.id === id && item.variant?.option === variantOption)
                    ),
                });
            },
            updateQuantity: (id, quantity, variantOption) => {
                if (quantity <= 0) {
                    get().removeItem(id, variantOption);
                    return;
                }
                const updatedItems = get().items.map((item) => {
                    if (item.id === id && item.variant?.option === variantOption) {
                        return { ...item, quantity };
                    }
                    return item;
                });
                set({ items: updatedItems });
            },
            clearCart: () => set({ items: [] }),
            toggleCart: (open) => set((state) => ({ isOpen: open !== undefined ? open : !state.isOpen })),
            getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
            getTotalPrice: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0),
        }),
        {
            name: 'cart-storage',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
