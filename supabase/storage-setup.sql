-- =============================================
-- SUPABASE STORAGE BUCKET SETUP
-- Run this in Supabase SQL Editor to enable image uploads
-- =============================================

-- Note: Buckets are typically created via Dashboard > Storage > New bucket
-- This SQL sets up the RLS policies for the bucket

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public read access for product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete own images" ON storage.objects;

-- Allow public read access to product-images bucket
CREATE POLICY "Public read access for product images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- Allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'product-images'
    AND auth.role() = 'authenticated'
);

-- Allow authenticated users to update their images
CREATE POLICY "Authenticated users can update images"
ON storage.objects FOR UPDATE
USING (
    bucket_id = 'product-images'
    AND auth.role() = 'authenticated'
);

-- Allow authenticated users to delete images
CREATE POLICY "Authenticated users can delete images"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'product-images'
    AND auth.role() = 'authenticated'
);

-- =============================================
-- INSTRUCTIONS:
-- 1. Go to your Supabase Dashboard
-- 2. Navigate to Storage section
-- 3. Click "New bucket"
-- 4. Name it "product-images"
-- 5. Check "Public bucket" (for public read access)
-- 6. Click "Create bucket"
-- 7. Run this SQL to set up the policies
-- =============================================
