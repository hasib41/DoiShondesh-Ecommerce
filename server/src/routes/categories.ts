import { Router, Request, Response } from 'express';
import supabase from '../utils/supabase';

const router = Router();

// Get all categories
router.get('/', async (_req: Request, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .eq('is_active', true)
            .order('name');

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

// Get category with products
router.get('/:slug', async (req: Request, res: Response): Promise<void> => {
    try {
        const { data: category, error } = await supabase
            .from('categories')
            .select('*')
            .eq('slug', req.params.slug)
            .single();

        if (error || !category) {
            res.status(404).json({ error: 'Category not found' });
            return;
        }

        const { data: products } = await supabase
            .from('products')
            .select('*')
            .eq('category_id', category.id)
            .eq('is_active', true);

        res.json({ ...category, products });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch category' });
    }
});

export default router;
