"use client";

import { createContext, useContext, useEffect, useState } from "react";

export interface CartItem {
    productId: string;
    name: string;
    sellerName: string;
    regularPrice: number;
    price: number;
    thumbnailUrl?: string;
    fileType?: string;
    fileSize?: string;
}

interface CartContextValue {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (productId: string) => void;
    clearCart: () => void;
    count: number;
}

const CartContext = createContext<CartContextValue>({
    items: [],
    addItem: () => {},
    removeItem: () => {},
    clearCart: () => {},
    count: 0,
});

const STORAGE_KEY = "pixelmart_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    // eslint-disable-next-line react-hooks/set-state-in-effect
                    setItems(parsed);
                }
            }
        } catch {
            // ignore storage errors
        } finally {
            setHydrated(true);
        }
    }, []);

    useEffect(() => {
        if (!hydrated) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // ignore storage errors
        }
    }, [items, hydrated]);

    const addItem = (item: CartItem) => {
        setItems((prev) =>
            prev.some((p) => p.productId === item.productId)
                ? prev
                : [...prev, item]
        );
    };

    const removeItem = (productId: string) => {
        setItems((prev) => prev.filter((p) => p.productId !== productId));
    };

    const clearCart = () => {
        setItems([]);
    };

    return (
        <CartContext.Provider
            value={{ items, addItem, removeItem, clearCart, count: items.length }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}

