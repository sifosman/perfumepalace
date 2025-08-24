-- Insert Perfume Products Script
-- This script clears existing dummy data and adds the 4 perfume products to the products table

-- First, clear existing dummy products
DELETE FROM products;

-- Get the category ID for Perfume and insert products
WITH perfume_category AS (
  SELECT id FROM categories WHERE name = 'Perfume' LIMIT 1
)
INSERT INTO products (
  name, 
  brand,
  description, 
  price, 
  image_url, 
  category_id, 
  stock, 
  is_featured,
  gender,
  sku,
  created_at, 
  updated_at
) 
SELECT 
  product_data.name,
  product_data.brand,
  product_data.description,
  product_data.price,
  product_data.image_url,
  perfume_category.id,
  product_data.stock,
  product_data.is_featured,
  product_data.gender,
  product_data.sku,
  NOW(),
  NOW()
FROM perfume_category,
(
  VALUES 
    ('BLACK RANGE FOR MEN', 'EMA Perfumes', 'Premium black range fragrance designed for men with sophisticated and bold scent notes', 299.99, 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/perfume-black.png', 50, true, 'men', 'EMA-PERF-BLACK-001'),
    ('TEAL RANGE FOR MEN', 'EMA Perfumes', 'Fresh teal range fragrance for men with aquatic and invigorating scent profile', 299.99, 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/perfume-teal.png', 45, true, 'men', 'EMA-PERF-TEAL-002'),
    ('PINK RANGE FOR WOMEN', 'EMA Perfumes', 'Elegant pink range fragrance for women with floral and feminine notes', 299.99, 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/perfume-pink.png', 40, true, 'women', 'EMA-PERF-PINK-003'),
    ('NAVY RANGE FOR WOMEN', 'EMA Perfumes', 'Sophisticated navy range fragrance for women with deep and luxurious scent', 299.99, 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/perfume-navy.png', 35, true, 'women', 'EMA-PERF-NAVY-004')
) AS product_data(name, brand, description, price, image_url, stock, is_featured, gender, sku)
ON CONFLICT (sku) DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  image_url = EXCLUDED.image_url,
  stock = EXCLUDED.stock,
  is_featured = EXCLUDED.is_featured,
  gender = EXCLUDED.gender,
  updated_at = NOW();

-- Verify the products were inserted
SELECT 
  p.id, 
  p.name, 
  p.brand,
  p.price, 
  p.stock,
  p.gender,
  p.sku,
  c.name as category_name
FROM products p
JOIN categories c ON p.category_id = c.id
WHERE c.name = 'Perfume'
ORDER BY p.name;