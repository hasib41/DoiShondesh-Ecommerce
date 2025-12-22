import { Router, Response } from 'express';
import supabase from '../utils/supabase';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest, OrderItem } from '../types';

const router = Router();

const generateOrderNumber = (): string => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `DS-${timestamp}-${random}`;
};

// Create order
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { items, shipping_address, payment_method, notes } = req.body;

        if (!items || items.length === 0) {
            res.status(400).json({ error: 'No items in order' });
            return;
        }

        let subtotal = 0;
        const orderItems: Omit<OrderItem, 'id' | 'order_id'>[] = [];

        for (const item of items) {
            const { data: product } = await supabase
                .from('products')
                .select('*')
                .eq('id', item.product_id)
                .single();

            if (!product) {
                res.status(400).json({ error: `Product not found: ${item.product_id}` });
                return;
            }

            const price = product.sale_price || product.price;
            const itemTotal = price * item.quantity;
            subtotal += itemTotal;

            orderItems.push({
                product_id: product.id,
                product_name: product.name,
                price,
                quantity: item.quantity,
                total: itemTotal
            });
        }

        const shipping_cost = subtotal >= 1000 ? 0 : 60;
        const total = subtotal + shipping_cost;

        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert({
                user_id: req.user!.id,
                order_number: generateOrderNumber(),
                status: 'pending',
                subtotal,
                shipping_cost,
                total,
                shipping_address,
                payment_method,
                notes
            })
            .select()
            .single();

        if (orderError) {
            res.status(400).json({ error: orderError.message });
            return;
        }

        const itemsWithOrderId = orderItems.map(item => ({
            ...item,
            order_id: order.id
        }));

        await supabase.from('order_items').insert(itemsWithOrderId);

        res.status(201).json({
            message: 'Order placed successfully',
            order: { ...order, items: orderItems }
        });
    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({ error: 'Failed to create order' });
    }
});

// Get user's orders
router.get('/my-orders', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('orders')
            .select('*, order_items(*)')
            .eq('user_id', req.user!.id)
            .order('created_at', { ascending: false });

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// Get single order
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('orders')
            .select('*, order_items(*)')
            .eq('id', req.params.id)
            .eq('user_id', req.user!.id)
            .single();

        if (error || !data) {
            res.status(404).json({ error: 'Order not found' });
            return;
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch order' });
    }
});

export default router;
