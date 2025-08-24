-- Insert Navy Range Variations
-- Based on EMA Perfumes Navy Range product data
-- This script adds all the scent variations for the Ladies Navy Range perfume

-- Get the product ID for Navy Range and insert variations
WITH navy_range_product AS (
  SELECT id FROM products WHERE sku = 'EMA-PERF-NAVY-004' LIMIT 1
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
  navy_range_product.id,
  variation_data.variation_code,
  variation_data.variation_name,
  variation_data.description,
  variation_data.inspired_by,
  variation_data.price,
  variation_data.stock,
  variation_data.is_available
FROM navy_range_product,
(
  VALUES 
    ('AE', 'Aromatics Essence', 'A sophisticated aromatic fragrance with herbal and floral notes that embody timeless elegance.', 'Inspired by Aromatics by Clinique', 55.00, 150, true),
    ('AL', 'Alien Mystery', 'An otherworldly and mysterious fragrance with captivating alien-like qualities.', 'Inspired by Alien by Thierry Mugler', 55.00, 120, true),
    ('AM', 'Amarige Bloom', 'A vibrant and luxurious floral bouquet that celebrates feminine beauty and grace.', 'Inspired by Amarige by Givenchy', 55.00, 135, true),
    ('BG', 'Burberry Grace', 'A divine and graceful fragrance that embodies the goddess within every woman.', 'Inspired by Burberry Goddess', 55.00, 110, true),
    ('BT', 'Beautiful Elegance', 'A timeless classic that captures natural beauty and feminine sophistication.', 'Inspired by Beautiful by Estee Lauder', 55.00, 140, true),
    ('CH', 'Chanel Classic', 'The iconic French fragrance that defines elegance and timeless sophistication.', 'Inspired by Chanel No. 5', 55.00, 160, true),
    ('CL', 'Chloe Romance', 'A romantic and feminine fragrance that captures modern grace and elegance.', 'Inspired by Chloe', 55.00, 125, true),
    ('CP', 'Coppelia Dance', 'A graceful and enchanting fragrance that dances delicately on the skin.', 'Inspired by Coppelia', 55.00, 100, true),
    ('DG', 'Dolce Vita', 'An Italian-inspired fragrance that embodies the sweet life and luxury.', 'Inspired by Dolce & Gabbana', 55.00, 130, true),
    ('EX', 'Exclamation Bold', 'A bold and confident fragrance that makes a powerful statement.', 'Inspired by Exclamation', 55.00, 115, true),
    ('FW', 'Far Away Dreams', 'An exotic and dreamy fragrance that transports you to distant places.', 'Inspired by Far Away', 55.00, 145, true),
    ('GC', 'Gabrielle Chic', 'A modern and chic fragrance that embodies independence and feminine strength.', 'Inspired by Gabrielle Chanel', 55.00, 155, true),
    ('GR', 'Gucci Rush', 'An intense and passionate fragrance that captures the excitement of modern life.', 'Inspired by Gucci Rush', 55.00, 105, true),
    ('IL', 'Issey Pure', 'A pure and refreshing fragrance that captures the essence of water and nature.', 'Inspired by Issey Miyake', 55.00, 140, true),
    ('NR', 'Narciso Elegance', 'An elegant and sophisticated fragrance that celebrates modern femininity.', 'Inspired by Narciso Rodriguez', 55.00, 120, true),
    ('O', 'Opium Mystery', 'A mysterious and exotic oriental fragrance with intoxicating qualities.', 'Inspired by Opium', 55.00, 110, true),
    ('ON', 'Ombre Nomade', 'A nomadic fragrance that captures the spirit of adventure and exotic travels.', 'Inspired by Ombre Nomade Louis Vuitton', 55.00, 95, true),
    ('OS', 'Oud Satin', 'A luxurious oud fragrance with smooth, satin-like qualities and opulent character.', 'Inspired by Oud Satin Mood', 55.00, 85, true),
    ('PL', 'Pleasures Joy', 'A joyful and uplifting fragrance that celebrates lifes simple pleasures.', 'Inspired by Pleasures', 55.00, 135, true),
    ('PN', 'Panache Style', 'A stylish fragrance that embodies confidence and sophisticated charm.', 'Inspired by Panache', 55.00, 125, true),
    ('RD', 'Red Door Passion', 'A passionate and bold fragrance that opens doors to confidence and allure.', 'Inspired by Red Door', 55.00, 115, true),
    ('RT', 'Rose The One', 'A romantic rose fragrance that celebrates the queen of flowers in all their glory.', 'Inspired by Dolce & Gabbana Rose the One', 55.00, 140, true),
    ('TF', 'Tobacco Vanille', 'A warm and sophisticated fragrance with rich tobacco and vanilla notes.', 'Inspired by Tom Ford Tobacco Vanille', 55.00, 90, true),
    ('TT', 'Divine Grace', 'A divine fragrance that embodies spiritual grace and heavenly beauty.', 'Inspired by J.P.G Divine', 55.00, 105, true),
    ('W', 'White Diamond', 'A brilliant and sparkling fragrance that shines like a precious diamond.', 'Inspired by White Diamond', 55.00, 150, true),
    ('WL', 'White Linen', 'A fresh and clean fragrance that captures the purity of crisp white linen.', 'Inspired by White Linen', 55.00, 130, true),
    ('WO', 'White Oud', 'A sophisticated oud fragrance with white floral notes and elegant character.', 'Inspired by White Oud Montale', 55.00, 100, true)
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
WHERE p.sku = 'EMA-PERF-NAVY-004'
ORDER BY pv.variation_code;

-- Summary
SELECT 
    p.name as product_name,
    COUNT(pv.id) as total_variations,
    AVG(pv.price) as average_price,
    SUM(pv.stock) as total_stock
FROM products p
LEFT JOIN product_variations pv ON p.id = pv.product_id
WHERE p.sku = 'EMA-PERF-NAVY-004'
GROUP BY p.id, p.name;