import { Router, Response } from 'express';
import supabase from '../utils/supabase';
import { optionalAuth } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all products with filters
router.get('/', optionalAuth, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const {
            category,
            featured,
            search,
            min_price,
            max_price,
            sort = 'created_at',
            order = 'desc',
            limit = '20',
            page = '1'
        } = req.query as Record<string, string>;

        const limitNum = parseInt(limit);
        const pageNum = parseInt(page);
        const offset = (pageNum - 1) * limitNum;

        let query = supabase
            .from('products')
            .select('*, categories(id, name, slug)', { count: 'exact' })
            .eq('is_active', true);

        if (category) {
            const { data: cat } = await supabase
                .from('categories')
                .select('id')
                .eq('slug', category)
                .single();
            if (cat) query = query.eq('category_id', cat.id);
        }

        if (featured === 'true') query = query.eq('is_featured', true);
        if (search) query = query.ilike('name', `%${search}%`);
        if (min_price) query = query.gte('price', parseFloat(min_price));
        if (max_price) query = query.lte('price', parseFloat(max_price));

        query = query.order(sort, { ascending: order === 'asc' });
        query = query.range(offset, offset + limitNum - 1);

        const { data, count, error } = await query;

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }

        res.json({
            products: data,
            pagination: {
                total: count || 0,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil((count || 0) / limitNum)
            }
        });
    } catch (error) {
        console.error('Products fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Get featured products
router.get('/featured', async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name, slug)')
            .eq('is_active', true)
            .eq('is_featured', true)
            .limit(8);

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch featured products' });
    }
});

// Get single product by slug
router.get('/:slug', optionalAuth, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { data: product, error } = await supabase
            .from('products')
            .select(`
        *,
        categories(id, name, slug),
        reviews(
          id, rating, comment, created_at,
          profiles(full_name, avatar_url)
        )
      `)
            .eq('slug', req.params.slug)
            .eq('is_active', true)
            .single();

        if (error || !product) {
            res.status(404).json({ error: 'Product not found' });
            return;
        }

        const reviews = product.reviews as Array<{ rating: number }> || [];
        const avgRating = reviews.length
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
            : 0;

        res.json({ ...product, avgRating });
    } catch (error) {
        console.error('Product fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});

export default router;
