-- Insert Hand Cream Products for EMA Perfumes
-- Based on data from emaconnect.co.za

INSERT INTO products (
    id,
    name,
    brand,
    description,
    price,
    category_id,
    sku,
    stock,
    image_url,
    gender,
    size,
    created_at,
    updated_at
) VALUES 
(
    gen_random_uuid(),
    'MENS BLACK RANGE - HAND CREAM',
    'EMA Perfumes',
    'The Men''s Black Hand Cream range embodies timeless class, offering a selection of scents for every occasion and season. From the rich and enduring notes of Amber to the modern and spicy touch of Woody spicy, each fragrance caters to the different preferences of the sophisticated man. The Black Range is designed for the individual who appreciates classic charm, refined style, and a lasting impression that lingers in the air. 100ml',
    30.00,
    (SELECT id FROM categories WHERE name = 'Hand Cream'),
    'EMA-HANDCREAM-BLACK-001',
    100,
    'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    'men',
    '100ml',
    NOW(),
    NOW()
),
(
    gen_random_uuid(),
    'MENS TEAL RANGE - HAND CREAM',
    'EMA Perfumes',
    'Introducing the Teal Men''s Hand Cream range. Designed for the daring and competitive man; this collection offers a clean, fun, fresh and cool experience. Immerse yourself in a blend of aromatic fougère and woody aromatic notes, perfectly complementing the modern gentleman''s style. Elevate your presence with Teal, where each scent captures the essence of a bold, confident lifestyle. 100ml',
    30.00,
    (SELECT id FROM categories WHERE name = 'Hand Cream'),
    'EMA-HANDCREAM-TEAL-002',
    100,
    'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    'men',
    '100ml',
    NOW(),
    NOW()
),
(
    gen_random_uuid(),
    'LADIES NAVY RANGE - HAND CREAM',
    'EMA Perfumes',
    'Introducing the Navy Ladies'' Hand Cream range, a collection of women''s perfumes that radiates strength and sophistication. Wrapped in deep navy, these scents blend floral, chypre, floral aldehyde and floral woody notes. Crafted for the strong professional women, each fragrance is a timeless expression of classic elegance and serenity. Enhance your presence with the navy range, where bold aromas reflect the strength and grace of the modern women. 100ml',
    30.00,
    (SELECT id FROM categories WHERE name = 'Hand Cream'),
    'EMA-HANDCREAM-NAVY-003',
    100,
    'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    'women',
    '100ml',
    NOW(),
    NOW()
),
(
    gen_random_uuid(),
    'LADIES PINK RANGE - HAND CREAM',
    'EMA Perfumes',
    'The Pink Range Hand Cream collection embodies femininity and grace, offering delicate and enchanting scents perfect for the modern woman. Each fragrance in this range captures the essence of elegance and sophistication, designed for those who appreciate refined beauty and timeless charm. The Pink Range celebrates the gentle strength and graceful spirit of contemporary women. 100ml',
    30.00,
    (SELECT id FROM categories WHERE name = 'Hand Cream'),
    'EMA-HANDCREAM-PINK-004',
    100,
    'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    'women',
    '100ml',
    NOW(),
    NOW()
)
ON CONFLICT (sku) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    category_id = EXCLUDED.category_id,
    stock = EXCLUDED.stock,
    image_url = EXCLUDED.image_url,
    gender = EXCLUDED.gender,
    size = EXCLUDED.size,
    updated_at = NOW();

-- Verification query
SELECT 
    p.name,
    p.sku,
    p.price,
    c.name as category,
    p.stock,
    p.gender,
    p.size
FROM products p
JOIN categories c ON p.category_id = c.id
WHERE c.name = 'Hand Cream'
ORDER BY p.name;

-- Summary
SELECT 
    c.name as category,
    COUNT(*) as product_count,
    AVG(p.price) as average_price
FROM products p
JOIN categories c ON p.category_id = c.id
WHERE c.name = 'Hand Cream'
GROUP BY c.name;