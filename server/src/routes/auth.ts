import { Router, Request, Response } from 'express';
import supabase from '../utils/supabase';
import { registerValidation, loginValidation } from '../middleware/validate';
import { authRateLimit } from '../middleware/rateLimit';

const router = Router();

// Apply rate limiting to auth routes
router.use(authRateLimit);

// Register new user
router.post('/register', registerValidation, async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password, full_name, phone } = req.body;

        const { data: authData, error: authError } = await supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true
        });

        if (authError) {
            res.status(400).json({ error: authError.message });
            return;
        }

        const { error: profileError } = await supabase
            .from('profiles')
            .insert({
                id: authData.user.id,
                full_name,
                phone,
                role: 'customer'
            });

        if (profileError) {
            console.error('Profile creation error:', profileError);
        }

        res.status(201).json({
            message: 'User registered successfully',
            user: authData.user
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login
router.post('/login', loginValidation, async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            res.status(401).json({ error: error.message });
            return;
        }

        const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

        res.json({
            user: data.user,
            profile,
            session: data.session
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Get current user
router.get('/me', async (req: Request, res: Response): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ error: 'No token provided' });
            return;
        }

        const token = authHeader.split(' ')[1];
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            res.status(401).json({ error: 'Invalid token' });
            return;
        }

        const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

        res.json({ user, profile });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get user' });
    }
});

// Update profile
router.put('/profile', async (req: Request, res: Response): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ error: 'No token provided' });
            return;
        }

        const token = authHeader.split(' ')[1];
        const { data: { user }, error: authError } = await supabase.auth.getUser(token);

        if (authError || !user) {
            res.status(401).json({ error: 'Invalid token' });
            return;
        }

        const { full_name, phone, avatar_url } = req.body;

        const { data, error } = await supabase
            .from('profiles')
            .update({ full_name, phone, avatar_url })
            .eq('id', user.id)
            .select()
            .single();

        if (error) {
            res.status(400).json({ error: error.message });
            return;
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

export default router;
