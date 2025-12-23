import { Router, Response } from 'express';
import multer from 'multer';
import supabase from '../utils/supabase';
import { AuthRequest } from '../types';
import crypto from 'crypto';
import path from 'path';

const router = Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();

// File filter to accept only images
const fileFilter = (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.'));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
});

// Upload single image
router.post(
    '/image',
    upload.single('image'),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            if (!req.file) {
                res.status(400).json({ error: 'No file uploaded' });
                return;
            }

            const file = req.file;
            const fileExt = path.extname(file.originalname).toLowerCase();
            const fileName = `${crypto.randomUUID()}${fileExt}`;
            const folder = req.body.folder || 'products';
            const filePath = `${folder}/${fileName}`;

            // Upload to Supabase Storage
            const { data, error } = await supabase.storage
                .from('product-images')
                .upload(filePath, file.buffer, {
                    contentType: file.mimetype,
                    cacheControl: '3600',
                    upsert: false,
                });

            if (error) {
                console.error('Supabase upload error:', error);
                res.status(500).json({ error: 'Failed to upload image', details: error.message });
                return;
            }

            // Get public URL
            const { data: urlData } = supabase.storage
                .from('product-images')
                .getPublicUrl(data.path);

            res.json({
                url: urlData.publicUrl,
                path: data.path,
                fileName,
            });
        } catch (error) {
            console.error('Upload error:', error);
            res.status(500).json({ error: 'Failed to upload image' });
        }
    }
);

// Delete image
router.delete('/image', async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { path: imagePath } = req.body;

        if (!imagePath) {
            res.status(400).json({ error: 'Image path is required' });
            return;
        }

        const { error } = await supabase.storage
            .from('product-images')
            .remove([imagePath]);

        if (error) {
            res.status(500).json({ error: 'Failed to delete image', details: error.message });
            return;
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ error: 'Failed to delete image' });
    }
});

export default router;
