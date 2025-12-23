import { Router, Response, Request } from 'express';
import supabase from '../utils/supabase';
import { authMiddleware, adminMiddleware } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Public stats endpoint (for development - add auth in production)
router.get('/stats', async (_req: Request, res: Response): Promise<void> => {
    try {
        const [products, orders, customers, categories] = await Promise.all([
            supabase.from('products').select('*', { count: 'exact', head: true }),
            supabase.from('orders').select('*', { count: 'exact', head: true }),
            supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
            supabase.from('categories').select('*', { count: 'exact', head: true })
        ]);

        const { data: recentOrders } = await supabase
            .from('orders')
            .select('*, profiles(full_name)')
            .order('created_at', { ascending: false })
            .limit(5);

        const { data: revenue } = await supabase
            .from('orders')
            .select('total')
            .eq('payment_status', 'paid');

        const totalRevenue = revenue?.reduce((sum, o) => sum + parseFloat(String(o.total)), 0) || 0;

        res.json({
            stats: {
                products: products.count || 0,
                orders: orders.count || 0,
                customers: customers.count || 0,
                categories: categories.count || 0,
                revenue: totalRevenue
            },
            recentOrders: recentOrders || []
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// Public products list (for development)
router.get('/products', async (_req: Request, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .order('created_at', { ascending: false });

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json({ products: data || [] });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Public categories list (for development)
router.get('/categories', async (_req: Request, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase.from('categories').select('*').order('name');
        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json({ categories: data || [] });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

// Public orders list (for development)
router.get('/orders', async (req: Request, res: Response): Promise<void> => {
    try {
        const { status } = req.query;
        let query = supabase
            .from('orders')
            .select('*, profiles(full_name, phone), order_items(*)')
            .order('created_at', { ascending: false });

        if (status && status !== 'all') query = query.eq('status', status as string);

        const { data, error } = await query;
        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json({ orders: data || [] });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// Protected routes below (require authentication)
router.use(authMiddleware, adminMiddleware);

// Dashboard stats (protected)
router.get('/dashboard', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [products, orders, customers, categories] = await Promise.all([
            supabase.from('products').select('*', { count: 'exact', head: true }),
            supabase.from('orders').select('*', { count: 'exact', head: true }),
            supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
            supabase.from('categories').select('*', { count: 'exact', head: true })
        ]);

        const { data: recentOrders } = await supabase
            .from('orders')
            .select('*, profiles(full_name)')
            .order('created_at', { ascending: false })
            .limit(5);

        const { data: revenue } = await supabase
            .from('orders')
            .select('total')
            .eq('payment_status', 'paid');

        const totalRevenue = revenue?.reduce((sum, o) => sum + parseFloat(String(o.total)), 0) || 0;

        res.json({
            stats: {
                products: products.count || 0,
                orders: orders.count || 0,
                customers: customers.count || 0,
                categories: categories.count || 0,
                revenue: totalRevenue
            },
            recentOrders
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
});

// Products CRUD
router.get('/products', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .order('created_at', { ascending: false });

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

router.post('/products', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, description, price, sale_price, category_id, images, stock, unit, weight, is_featured } = req.body;

        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

        const { data, error } = await supabase
            .from('products')
            .insert({
                name, slug, description, price, sale_price, category_id,
                images, stock, unit, weight, is_featured
            })
            .select()
            .single();

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create product' });
    }
});

router.put('/products/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active } = req.body;

        const updateData: Record<string, unknown> = { description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active };

        if (name) {
            updateData.name = name;
            updateData.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }

        const { data, error } = await supabase
            .from('products')
            .update(updateData)
            .eq('id', req.params.id)
            .select()
            .single();

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update product' });
    }
});

router.delete('/products/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', req.params.id);

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

// Categories CRUD
router.get('/categories', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase.from('categories').select('*').order('name');
        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

router.post('/categories', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, description, image_url } = req.body;
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

        const { data, error } = await supabase
            .from('categories')
            .insert({ name, slug, description, image_url })
            .select()
            .single();

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create category' });
    }
});

router.put('/categories/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, description, image_url, is_active } = req.body;

        const updateData: Record<string, unknown> = { description, image_url, is_active };
        if (name) {
            updateData.name = name;
            updateData.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }

        const { data, error } = await supabase
            .from('categories')
            .update(updateData)
            .eq('id', req.params.id)
            .select()
            .single();

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update category' });
    }
});

router.delete('/categories/:id', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { error } = await supabase.from('categories').delete().eq('id', req.params.id);
        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json({ message: 'Category deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete category' });
    }
});

// Orders management
router.get('/orders', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { status } = req.query;

        let query = supabase
            .from('orders')
            .select('*, profiles(full_name, phone), order_items(*)')
            .order('created_at', { ascending: false });

        if (status) query = query.eq('status', status as string);

        const { data, error } = await query;

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

router.put('/orders/:id/status', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { status, payment_status } = req.body;

        const updateData: Record<string, unknown> = {};
        if (status) updateData.status = status;
        if (payment_status) updateData.payment_status = payment_status;

        const { data, error } = await supabase
            .from('orders')
            .update(updateData)
            .eq('id', req.params.id)
            .select()
            .single();

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update order' });
    }
});

// Customers
router.get('/customers', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('role', 'customer')
            .order('created_at', { ascending: false });

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch customers' });
    }
});

export default router;
