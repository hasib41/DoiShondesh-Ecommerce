import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, User, Profile } from '../types';

// Cart Store
interface CartState {
    items: CartItem[];
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product: Product, quantity = 1) => {
                const items = get().items;
                const existing = items.find(i => i.id === product.id);

                if (existing) {
                    set({
                        items: items.map(i =>
                            i.id === product.id
                                ? { ...i, quantity: i.quantity + quantity }
                                : i
                        )
                    });
                } else {
                    set({ items: [...items, { ...product, quantity }] });
                }
            },

            removeItem: (id: string) => {
                set({ items: get().items.filter(i => i.id !== id) });
            },

            updateQuantity: (id: string, quantity: number) => {
                if (quantity <= 0) {
                    get().removeItem(id);
                    return;
                }
                set({
                    items: get().items.map(i =>
                        i.id === id ? { ...i, quantity } : i
                    )
                });
            },

            clearCart: () => set({ items: [] }),

            getTotal: () => {
                return get().items.reduce(
                    (sum, item) => sum + (item.sale_price || item.price) * item.quantity,
                    0
                );
            },

            getItemCount: () => {
                return get().items.reduce((sum, item) => sum + item.quantity, 0);
            }
        }),
        { name: 'doi-shondesh-cart' }
    )
);

// Auth Store
interface AuthState {
    user: User | null;
    profile: Profile | null;
    accessToken: string | null;
    isLoading: boolean;
    setUser: (user: User | null) => void;
    setProfile: (profile: Profile | null) => void;
    setAccessToken: (token: string | null) => void;
    setLoading: (loading: boolean) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            profile: null,
            accessToken: null,
            isLoading: true,

            setUser: (user) => set({ user }),
            setProfile: (profile) => set({ profile }),
            setAccessToken: (accessToken) => set({ accessToken }),
            setLoading: (isLoading) => set({ isLoading }),

            logout: () => set({
                user: null,
                profile: null,
                accessToken: null
            })
        }),
        {
            name: 'doi-shondesh-auth',
            partialize: (state) => ({
                accessToken: state.accessToken
            })
        }
    )
);
