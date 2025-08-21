'use client';
import { create } from 'zustand';
import { Book } from "../components/BookList";

type FilterState = {
    searchTerm: string,
    setSearchTerm: (term: string) => void
}
export const useFilterStore = create<FilterState>((set) => ({
    searchTerm: '',
    setSearchTerm: (term: string) => set({ searchTerm: term })
}));

type CartState = {
    cartItems: Book[],
    setCartItems: (items: Book[]) => void,
    addToCart: (book: Book) => void,
    removeFromCart: (index: number) => void
}
export const useCartStore = create<CartState>((set) => ({
    cartItems: [],
    setCartItems: (items) => set({ cartItems: items }),
    addToCart: (book) => set((prev) => ({ cartItems: [...prev.cartItems, book] })),
    removeFromCart: (index) => set((prev) => ({ cartItems: prev.cartItems.filter((_, i) => i !== index) })),
}));
