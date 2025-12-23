-- =============================================
-- DOI-SHONDESH E-COMMERCE SEED DATA
-- Run this AFTER schema.sql in Supabase SQL Editor
-- =============================================

-- Clear existing data (optional - comment out if you want to keep existing data)
-- TRUNCATE categories, products, reviews RESTART IDENTITY CASCADE;

-- =============================================
-- CATEGORIES
-- =============================================
INSERT INTO categories (name, slug, description, image_url, is_active) VALUES
  ('দই (Doi/Yogurt)', 'doi', 'Traditional Bangladeshi sweet and sour yogurt varieties in clay pots', '/images/products/mishti-doi.png', true),
  ('সন্দেশ (Shondesh)', 'shondesh', 'Classic Bengali milk-based sweets made from chhena', '/images/products/shondesh.png', true),
  ('রসগোল্লা (Rosogolla)', 'rosogolla', 'Soft spongy balls in sweet sugar syrup', '/images/products/rosogolla.png', true),
  ('চমচম (Chomchom)', 'chomchom', 'Oval shaped colorful sweets with coconut topping', '/images/products/chomchom.png', true),
  ('ঘি (Ghee)', 'ghee', 'Pure deshi ghee made from cow or buffalo milk', '/images/products/ghee.png', true),
  ('মধু (Honey)', 'honey', 'Pure organic honey from Sundarbans and local sources', '/images/products/honey.png', true),
  ('লাড্ডু (Laddu)', 'laddu', 'Round sweet balls made from boondi and gram flour', '/images/products/laddu.png', true),
  ('বিবিধ মিষ্টি (Mixed Sweets)', 'mixed-sweets', 'Various traditional Bangladeshi sweets', '/images/products/sweets.png', true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url;

-- =============================================
-- PRODUCTS - DOI (Yogurt) Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('দই বড় বাটি (Doi Boro Bati)', 'doi-boro-bati', 'Traditional mishti doi in large clay pot. Creamy, sweet, and authentic taste.', 400, NULL, (SELECT id FROM categories WHERE slug = 'doi'), ARRAY['/images/products/mishti-doi.png'], 50, 'piece', '2kg', true, true),
  ('দই কাপ (Doi Cup)', 'doi-cup', 'Individual serving of sweet yogurt in traditional clay cup.', 675, NULL, (SELECT id FROM categories WHERE slug = 'doi'), ARRAY['/images/products/mishti-doi.png'], 100, 'piece', '27 cups', false, true),
  ('দই খুলি বড় (Doi Khuli Boro)', 'doi-khuli-boro', 'Large open clay pot mishti doi with caramelized top.', 1100, NULL, (SELECT id FROM categories WHERE slug = 'doi'), ARRAY['/images/products/mishti-doi.png'], 30, 'piece', '5kg', true, true),
  ('দই সোটো বাটি (Doi Soto Bati)', 'doi-soto-bati', 'Small clay pot mishti doi, perfect for individual serving.', 150, NULL, (SELECT id FROM categories WHERE slug = 'doi'), ARRAY['/images/products/mishti-doi.png'], 80, 'piece', '500g', false, true),
  ('দই টক (Doi Tok)', 'doi-tok', 'Traditional sour yogurt, great for cooking and eating.', 2625, NULL, (SELECT id FROM categories WHERE slug = 'doi'), ARRAY['/images/products/mishti-doi.png'], 25, 'kg', '17.5kg', false, true),
  ('দুধ মালাই (Dudh Malai)', 'dudh-malai', 'Creamy milk-based dessert with thick malai layer.', 2010, NULL, (SELECT id FROM categories WHERE slug = 'doi'), ARRAY['/images/products/mishti-doi.png'], 20, 'kg', '67kg', true, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - SHONDESH Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('সন্দেশ (Shondesh)', 'shondesh-classic', 'Classic white shondesh made from fresh chhena with delicate sweetness.', 1225, NULL, (SELECT id FROM categories WHERE slug = 'shondesh'), ARRAY['/images/products/shondesh.png'], 40, 'kg', '3.5kg', true, true),
  ('দুধ সন্দেশ (Dudh Shondesh)', 'dudh-shondesh', 'Premium milk-based shondesh with rich creamy taste.', 520, NULL, (SELECT id FROM categories WHERE slug = 'shondesh'), ARRAY['/images/products/shondesh.png'], 35, 'kg', '2.6kg', true, true),
  ('দুধ সন্দেশ কাপ (Dudh Shondesh Cup)', 'dudh-shondesh-cup', 'Individual cups of delicious dudh shondesh.', 180, NULL, (SELECT id FROM categories WHERE slug = 'shondesh'), ARRAY['/images/products/shondesh.png'], 60, 'piece', '1 cup', false, true),
  ('পাড়া সন্দেশ (ParaShondesh)', 'para-shondesh', 'Traditional para style shondesh with authentic taste.', 665, NULL, (SELECT id FROM categories WHERE slug = 'shondesh'), ARRAY['/images/products/shondesh.png'], 30, 'kg', '1.9kg', false, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - ROSOGOLLA Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('রসগোল্লা (Rosgolla)', 'rosgolla-classic', 'Soft, spongy white balls soaked in light sugar syrup. The king of Bengali sweets.', 2840, NULL, (SELECT id FROM categories WHERE slug = 'rosogolla'), ARRAY['/images/products/rosogolla.png'], 50, 'kg', '142 pcs/kg', true, true),
  ('গুড়ের রসগোল্লা (Gurar Rosgolla)', 'gurar-rosgolla', 'Rosogolla made with date palm jaggery syrup.', 250, NULL, (SELECT id FROM categories WHERE slug = 'rosogolla'), ARRAY['/images/products/rosogolla.png'], 40, 'piece', '6 pcs', false, true),
  ('রসমালাই (Rosmalai)', 'rosmalai', 'Flat white discs soaked in sweet thickened milk with pistachios.', 875, NULL, (SELECT id FROM categories WHERE slug = 'rosogolla'), ARRAY['/images/products/rosmalai.png'], 45, 'kg', '2.5kg', true, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - CHOMCHOM Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('সাহী চমচম (Sahi Chomchom)', 'sahi-chomchom', 'Premium chomchom with rich stuffing and coconut topping.', 350, NULL, (SELECT id FROM categories WHERE slug = 'chomchom'), ARRAY['/images/products/cham-cham.png'], 40, 'kg', '1kg', true, true),
  ('মাওয়া চমচম (Maowa Chomchom)', 'maowa-chomchom', 'Chomchom made with khoya/mawa for extra richness.', 770, NULL, (SELECT id FROM categories WHERE slug = 'chomchom'), ARRAY['/images/products/chomchom.png'], 35, 'kg', '2.2kg', true, true),
  ('খির চমচম (Khir Chomchom)', 'khir-chomchom', 'Chomchom soaked in sweetened thickened milk.', 400, NULL, (SELECT id FROM categories WHERE slug = 'chomchom'), ARRAY['/images/products/chomchom.png'], 30, 'kg', '1kg', false, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - GHEE Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('খাঁটি ঘি (Pure Ghee)', 'pure-ghee', 'Pure deshi ghee made from cow milk with traditional aroma.', 6500, 6000, (SELECT id FROM categories WHERE slug = 'ghee'), ARRAY['/images/products/ghee.png'], 25, 'kg', '5kg', true, true),
  ('গাওয়া ঘি (Gawa Ghee)', 'gawa-ghee', 'Premium quality cow ghee with authentic taste.', 1400, NULL, (SELECT id FROM categories WHERE slug = 'ghee'), ARRAY['/images/products/ghee.png'], 30, 'kg', '1kg', false, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - HONEY Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('সুন্দরবনের মধু (Sundarban Honey)', 'sundarban-honey', 'Pure organic honey collected from Sundarbans mangrove forest.', 850, 750, (SELECT id FROM categories WHERE slug = 'honey'), ARRAY['/images/products/honey.png'], 40, 'jar', '500g', true, true),
  ('লিচু ফুলের মধু (Litchi Honey)', 'litchi-honey', 'Fragrant honey from litchi orchards with floral notes.', 700, NULL, (SELECT id FROM categories WHERE slug = 'honey'), ARRAY['/images/products/honey.png'], 35, 'jar', '500g', false, true),
  ('কালোজিরা মধু (Kalojira Honey)', 'kalojira-honey', 'Black seed infused honey with medicinal properties.', 900, NULL, (SELECT id FROM categories WHERE slug = 'honey'), ARRAY['/images/products/honey.png'], 25, 'jar', '500g', true, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - LADDU Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('লাড্ডু (Laddu)', 'laddu-classic', 'Traditional boondi laddu made with gram flour and ghee.', 864, NULL, (SELECT id FROM categories WHERE slug = 'laddu'), ARRAY['/images/products/laddu.png'], 50, 'kg', '3.2kg', true, true),
  ('মতিচুর লাড্ডু (Motichur Laddu)', 'motichur-laddu', 'Fine grain laddu that melts in mouth.', 950, NULL, (SELECT id FROM categories WHERE slug = 'laddu'), ARRAY['/images/products/laddu.png'], 40, 'kg', '2kg', false, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- PRODUCTS - MIXED SWEETS Category
-- =============================================
INSERT INTO products (name, slug, description, price, sale_price, category_id, images, stock, unit, weight, is_featured, is_active) VALUES
  ('কালোজাম (Kalojam)', 'kalojam', 'Dark brown sweet dumplings in rose-flavored syrup.', 700, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/kalojam.png'], 45, 'kg', '2.8kg', true, true),
  ('জামরুল (Jamrul)', 'jamrul', 'Soft round sweets soaked in sugar syrup.', 1140, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/rosogolla.png'], 35, 'kg', '3.8kg', false, true),
  ('গজর হালুয়া (Gojor Halua)', 'gojor-halua', 'Traditional carrot halwa made with ghee and milk.', 1260, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/sweets.png'], 30, 'kg', '2.8kg', true, true),
  ('গুড়ের বরফি (Gurar Borfi)', 'gurar-borfi', 'Date palm jaggery barfi with rich flavor.', 1935, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/shondesh.png'], 25, 'kg', '4.3kg', false, true),
  ('কাচা চানা (Kacha Chana)', 'kacha-chana', 'Fresh chhena-based sweet with soft texture.', 1485, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/shondesh.png'], 30, 'kg', '3.3kg', false, true),
  ('সাদা লাঞ্চা (Sada Lancha)', 'sada-lancha', 'White elongated sweet with sugar coating.', 2590, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/chomchom.png'], 25, 'kg', '7.4kg', false, true),
  ('খির মোহন (Khir Mohon)', 'khir-mohon', 'Disc-shaped sweet soaked in sweetened milk.', 450, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/rosmalai.png'], 35, 'kg', '1kg', true, true),
  ('বোম্বা রোল (Bombba Roll)', 'bombba-roll', 'Rolled sweet with coconut and khoya filling.', 275, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/chomchom.png'], 40, 'kg', '0.5kg', false, true),
  ('বোন্দা (Bonda)', 'bonda', 'Round fried snack balls, crispy outside soft inside.', 200, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/bonda.png'], 50, 'kg', '1kg', false, true),
  ('ক্রিমজাম (Creamjam)', 'creamjam', 'Cream-filled sweet with delicate flavor.', 450, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/chomchom.png'], 30, 'kg', '1.5kg', false, true),
  ('জিলাপি (Jilapi)', 'jilapi', 'Crispy spiral sweet soaked in sugar syrup.', 350, 300, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/jilapi.png'], 60, 'kg', '1kg', true, true),
  ('সরপুরি (Sorpuri)', 'sorpuri', 'Layered puff pastry sweet with sugar syrup.', 2880, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/sweets.png'], 20, 'kg', '7.2kg', false, true),
  ('টফি (Toffee)', 'toffee', 'Traditional milk toffee with caramelized flavor.', 1498, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/sweets.png'], 45, 'kg', '3.33kg', false, true),
  ('সাহিজাম (Sahijam)', 'sahijam', 'Special variety of jamun with unique taste.', 1014, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/kalojam.png'], 35, 'kg', '3.9kg', false, true),
  ('সাদা মিষ্টি (Sada Misty)', 'sada-misty', 'Simple white sweet with classic taste.', 450, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/shondesh.png'], 40, 'kg', '1kg', false, true),
  ('সাহী টোস্ট (Sahi Toast)', 'sahi-toast', 'Royal toast sweet with rich filling.', 245, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/shondesh.png'], 50, 'kg', '0.7kg', false, true),
  ('মালাই শোর (Malai Shor)', 'malai-shor', 'Cream-based sweet with soft texture.', 400, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/rosmalai.png'], 30, 'kg', '1kg', false, true),
  ('কমলাভোগ (Komlavog)', 'komlavog', 'Orange-colored sweet for special occasions.', 500, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/chomchom.png'], 25, 'kg', '1kg', false, true),
  ('কাটারীভোগ (Katarivog)', 'katarivog', 'Premium fragrant sweet with unique taste.', 980, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/shondesh.png'], 20, 'kg', '2.8kg', true, true),
  ('লাল লাঞ্চা (Lal Lanccha)', 'lal-lanccha', 'Red colored elongated sweet with syrup.', 630, NULL, (SELECT id FROM categories WHERE slug = 'mixed-sweets'), ARRAY['/images/products/chomchom.png'], 30, 'kg', '1.8kg', false, true)
ON CONFLICT (slug) DO NOTHING;

-- =============================================
-- Add some sample reviews (optional)
-- =============================================
-- Note: Reviews require user_id from profiles table
-- You can add reviews after users register

-- =============================================
-- Verify data
-- =============================================
SELECT 'Categories:' as info, COUNT(*) as count FROM categories;
SELECT 'Products:' as info, COUNT(*) as count FROM products;
