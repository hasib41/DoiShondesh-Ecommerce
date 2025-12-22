import { Request } from 'express';
import { User } from '@supabase/supabase-js';

export interface Profile {
    id: string;
    full_name: string | null;
    phone: string | null;
    avatar_url: string | null;
    role: 'customer' | 'admin';
    created_at: string;
}

export interface AuthRequest extends Request {
    user?: User;
    profile?: Profile;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    image_url: string | null;
    description: string | null;
    is_active: boolean;
    created_at: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    sale_price: number | null;
    category_id: string | null;
    images: string[];
    stock: number;
    unit: string;
    weight: string | null;
    is_featured: boolean;
    is_active: boolean;
    created_at: string;
    categories?: Category;
}

export interface OrderItem {
    id: string;
    order_id: string;
    product_id: string;
    product_name: string;
    price: number;
    quantity: number;
    total: number;
}

export interface Order {
    id: string;
    user_id: string;
    order_number: string;
    status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    subtotal: number;
    shipping_cost: number;
    total: number;
    shipping_address: ShippingAddress;
    payment_method: string;
    payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
    notes: string | null;
    created_at: string;
    order_items?: OrderItem[];
    profiles?: Profile;
}

export interface ShippingAddress {
    name: string;
    phone: string;
    address: string;
    city: string;
    postal_code: string;
}

export interface Review {
    id: string;
    product_id: string;
    user_id: string;
    rating: number;
    comment: string | null;
    created_at: string;
    profiles?: Profile;
}
