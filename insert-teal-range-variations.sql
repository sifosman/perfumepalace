-- Insert Teal Range Variations
-- Based on EMA Perfumes Teal Range product data
-- This script adds all the scent variations for the Mens Teal Range perfume

-- Get the product ID for Teal Range and insert variations
WITH teal_range_product AS (
  SELECT id FROM products WHERE sku = 'EMA-PERF-TEAL-002' LIMIT 1
)
INSERT INTO product_variations (
  product_id,
  variation_code,
  variation_name,
  description,
  inspired_by,
  price,
  stock,
  is_available
)
SELECT 
  teal_range_product.id,
  variation_data.variation_code,
  variation_data.variation_name,
  variation_data.description,
  variation_data.inspired_by,
  variation_data.price,
  variation_data.stock,
  variation_data.is_available
FROM teal_range_product,
(
  VALUES 
    ('CB', 'Chanel Blue', 'A sophisticated and elegant fragrance with fresh citrus and woody notes for the modern gentleman.', 'Inspired by Chanel Blue', 55.00, 120, true),
    ('DB', 'Dunhill Blue', 'A refined and distinguished fragrance that embodies British elegance and masculine sophistication.', 'Inspired by Dunhill Blue', 55.00, 110, true),
    ('DC', 'Diesel Bad', 'A rebellious and edgy fragrance for the man who breaks the rules with confidence and attitude.', 'Inspired by Diesel Bad', 55.00, 130, true),
    ('DI', 'Dunhill Icon', 'An iconic and timeless fragrance that represents strength, character, and unwavering determination.', 'Inspired by Dunhill Icon', 55.00, 115, true),
    ('DM', 'Dolce & Gabbana Men', 'A passionate and Mediterranean fragrance that captures the essence of Italian masculinity.', 'Inspired by Dolce & Gabbana Men', 55.00, 125, true),
    ('FR', 'Ferrari Black', 'A dynamic and powerful fragrance that embodies speed, luxury, and the thrill of the race.', 'Inspired by Ferrari Black', 55.00, 105, true),
    ('PH', 'Phantom', 'A futuristic and innovative fragrance that pushes boundaries with its modern and energetic appeal.', 'Inspired by Phantom Paco Rabanne', 55.00, 140, true),
    ('S', 'Sauvage', 'A wild and untamed fragrance that captures the raw beauty of nature and masculine freedom.', 'Inspired by Sauvage Dior', 55.00, 150, true),
    ('HB', 'Hugo Boss', 'A classic and professional fragrance that embodies success, ambition, and modern masculinity.', 'Inspired by Hugo Boss', 55.00, 135, true),
    ('I', 'Invictus', 'A victorious and triumphant fragrance for the man who conquers every challenge with determination.', 'Inspired by Invictus Paco Rabanne', 55.00, 125, true),
    ('IM', 'Issey Miyake', 'A fresh and aquatic fragrance that captures the purity and essence of water and nature.', 'Inspired by Issey Miyake', 55.00, 120, true),
    ('J', 'Jazz', 'A smooth and sophisticated fragrance with musical notes that create harmony and elegance.', 'Inspired by Jazz Y.S.L', 55.00, 100, true),
    ('JM', 'Joop Homme', 'A bold and distinctive fragrance that makes a statement with its unique and memorable character.', 'Inspired by Joop Homme', 55.00, 115, true),
    ('LC', 'Lacoste', 'A sporty and fresh fragrance that embodies the spirit of tennis and athletic excellence.', 'Inspired by Lacoste', 55.00, 130, true),
    ('NW', 'New West', 'An adventurous and pioneering fragrance for the man who explores new frontiers and possibilities.', 'Inspired by New West', 55.00, 110, true),
    ('PM', 'Pleasure For Men', 'A sensual and alluring fragrance that awakens the senses with its warm and inviting appeal.', 'Inspired by Pleasure For Men', 55.00, 125, true),
    ('TO', 'Tommy Boy', 'A youthful and energetic fragrance that captures the American spirit of freedom and adventure.', 'Inspired by Tommy Boy Tommy Hilfiger', 55.00, 135, true),
    ('TV', 'Tobacco Vanille', 'A rich and luxurious fragrance with warm tobacco and vanilla notes that exude sophistication.', 'Inspired by Tobacco Vanille Tom Ford', 55.00, 95, true),
    ('TZ', 'Tzar', 'A regal and commanding fragrance that embodies power, authority, and imperial magnificence.', 'Inspired by Tzar', 55.00, 105, true),
    ('V', 'Versace Eros', 'A passionate and seductive fragrance that embodies the power of love and masculine desire.', 'Inspired by Versace Eros', 55.00, 140, true)
) AS variation_data(variation_code, variation_name, description, inspired_by, price, stock, is_available)
ON CONFLICT (product_id, variation_code) DO UPDATE SET
  variation_name = EXCLUDED.variation_name,
  description = EXCLUDED.description,
  inspired_by = EXCLUDED.inspired_by,
  price = EXCLUDED.price,
  stock = EXCLUDED.stock,
  is_available = EXCLUDED.is_available,
  updated_at = NOW();

-- Verify the insertions
SELECT 
    pv.id,
    p.name as product_name,
    pv.variation_code,
    pv.variation_name,
    pv.inspired_by,
    pv.price,
    pv.stock
FROM product_variations pv
JOIN products p ON pv.product_id = p.id
WHERE p.sku = 'EMA-PERF-TEAL-002'
ORDER BY pv.variation_code;

-- Summary
SELECT 
    p.name as product_name,
    COUNT(pv.id) as total_variations,
    AVG(pv.price) as average_price,
    SUM(pv.stock) as total_stock
FROM products p
LEFT JOIN product_variations pv ON p.id = pv.product_id
WHERE p.sku = 'EMA-PERF-TEAL-002'
GROUP BY p.id, p.name;