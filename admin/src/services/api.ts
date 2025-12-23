import axios from 'axios';

// Use /api to leverage Vite proxy, or full URL if explicitly set
const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Dashboard API
export const dashboardApi = {
    getStats: async () => {
        const { data } = await api.get('/admin/stats');
        return data;
    },
};

// Products API
export const productsApi = {
    getAll: async (params?: { search?: string; page?: number; limit?: number }) => {
        const { data } = await api.get('/admin/products', { params });
        return data;
    },
    getById: async (id: string) => {
        const { data } = await api.get(`/admin/products/${id}`);
        return data;
    },
    create: async (productData: FormData) => {
        const { data } = await api.post('/admin/products', productData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data;
    },
    update: async (id: string, productData: FormData) => {
        const { data } = await api.put(`/admin/products/${id}`, productData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data;
    },
    delete: async (id: string) => {
        const { data } = await api.delete(`/admin/products/${id}`);
        return data;
    },
};

// Categories API
export const categoriesApi = {
    getAll: async () => {
        const { data } = await api.get('/admin/categories');
        return data;
    },
    create: async (categoryData: { name: string; description?: string; image_url?: string }) => {
        const { data } = await api.post('/admin/categories', categoryData);
        return data;
    },
    update: async (id: string, categoryData: { name?: string; description?: string; image_url?: string }) => {
        const { data } = await api.put(`/admin/categories/${id}`, categoryData);
        return data;
    },
    delete: async (id: string) => {
        const { data } = await api.delete(`/admin/categories/${id}`);
        return data;
    },
};

// Orders API
export const ordersApi = {
    getAll: async (params?: { status?: string; search?: string }) => {
        const { data } = await api.get('/admin/orders', { params });
        return data;
    },
    getById: async (id: string) => {
        const { data } = await api.get(`/admin/orders/${id}`);
        return data;
    },
    updateStatus: async (id: string, status: string) => {
        const { data } = await api.put(`/admin/orders/${id}`, { status });
        return data;
    },
};

// Customers API
export const customersApi = {
    getAll: async () => {
        const { data } = await api.get('/admin/customers');
        return data;
    },
};

// Upload API
export const uploadApi = {
    uploadImage: async (file: File, folder: string = 'products'): Promise<{ url: string; path: string; fileName: string }> => {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('folder', folder);

        const { data } = await api.post('/upload/image', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return data;
    },
    deleteImage: async (imagePath: string) => {
        const { data } = await api.delete('/upload/image', {
            data: { path: imagePath }
        });
        return data;
    },
};

export default api;
