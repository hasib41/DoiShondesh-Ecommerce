import axios, { AxiosError } from 'axios';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Global error handling
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ error?: string; details?: string[] }>) => {
        const message = error.response?.data?.error || error.message || 'An error occurred';

        // Handle specific error codes
        if (error.response?.status === 401) {
            useAuthStore.getState().logout();
            toast.error('Session expired. Please login again.');
        } else if (error.response?.status === 429) {
            toast.error('Too many requests. Please slow down.');
        } else if (error.response?.status >= 500) {
            toast.error('Server error. Please try again later.');
        }

        return Promise.reject(error);
    }
);

// Auth API
export const authApi = {
    login: async (email: string, password: string) => {
        const { data } = await api.post('/auth/login', { email, password });
        return data;
    },

    register: async (email: string, password: string, full_name: string, phone: string) => {
        const { data } = await api.post('/auth/register', { email, password, full_name, phone });
        return data;
    },

    getMe: async () => {
        const { data } = await api.get('/auth/me');
        return data;
    },

    updateProfile: async (profileData: { full_name?: string; phone?: string }) => {
        const { data } = await api.put('/auth/profile', profileData);
        return data;
    }
};

// Products API
export const productsApi = {
    getAll: async (params?: {
        category?: string;
        featured?: boolean;
        search?: string;
        page?: number;
        limit?: number;
    }) => {
        const { data } = await api.get('/products', { params });
        return data;
    },

    getFeatured: async () => {
        const { data } = await api.get('/products/featured');
        return data;
    },

    getBySlug: async (slug: string) => {
        const { data } = await api.get(`/products/${slug}`);
        return data;
    }
};

// Categories API
export const categoriesApi = {
    getAll: async () => {
        const { data } = await api.get('/categories');
        return data;
    },

    getBySlug: async (slug: string) => {
        const { data } = await api.get(`/categories/${slug}`);
        return data;
    }
};

// Orders API
export const ordersApi = {
    create: async (orderData: {
        items: { product_id: string; quantity: number }[];
        shipping_address: {
            name: string;
            phone: string;
            address: string;
            city: string;
            postal_code: string;
        };
        payment_method: string;
        notes?: string;
    }) => {
        const { data } = await api.post('/orders', orderData);
        return data;
    },

    getMyOrders: async () => {
        const { data } = await api.get('/orders/my-orders');
        return data;
    },

    getById: async (id: string) => {
        const { data } = await api.get(`/orders/${id}`);
        return data;
    }
};

export default api;
