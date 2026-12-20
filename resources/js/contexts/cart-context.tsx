import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { BookItem } from '@/data/mock-data';
import { MOCK_BOOKS } from '@/data/mock-data';

export type CartItem = {
    id: string;
    book: BookItem;
    variationLabel?: string;
    unitPrice: number;
    quantity: number;
};

type CartContextValue = {
    items: CartItem[];
    addItem: (book: BookItem, quantity: number, variationLabel?: string, unitPrice?: number) => void;
    updateQuantity: (itemId: string, delta: number) => void;
    removeItem: (itemId: string) => void;
    clearCart: () => void;
    totalQty: number;
    totalTypes: number;
    subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const INITIAL_CART: CartItem[] = [
    {
        id: 'bk-1::ARENA A1',
        book: MOCK_BOOKS[1],
        variationLabel: 'ARENA A1',
        unitPrice: 60_500,
        quantity: 1,
    },
];

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>(INITIAL_CART);

    const addItem = (
        book: BookItem,
        quantity: number,
        variationLabel?: string,
        unitPrice?: number,
    ) => {
        const key = `${book.id}::${variationLabel ?? 'default'}`;
        const price = unitPrice ?? book.price;
        setItems((prev) => {
            const existing = prev.find((i) => i.id === key);
            if (existing) {
                return prev.map((i) =>
                    i.id === key ? { ...i, quantity: i.quantity + quantity } : i,
                );
            }
            return [
                ...prev,
                {
                    id: key,
                    book,
                    variationLabel,
                    unitPrice: price,
                    quantity,
                },
            ];
        });
    };

    const updateQuantity = (itemId: string, delta: number) => {
        setItems((prev) =>
            prev
                .map((i) =>
                    i.id === itemId
                        ? { ...i, quantity: Math.max(1, i.quantity + delta) }
                        : i,
                ),
        );
    };

    const removeItem = (itemId: string) => {
        setItems((prev) => prev.filter((i) => i.id !== itemId));
    };

    const clearCart = () => {
        setItems([]);
    };

    const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalTypes = items.length;
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                addItem,
                updateQuantity,
                removeItem,
                clearCart,
                totalQty,
                totalTypes,
                subtotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart(): CartContextValue {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error('useCart must be used within CartProvider');
    }
    return ctx;
}
