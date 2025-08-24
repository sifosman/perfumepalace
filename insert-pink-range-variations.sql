-- Insert Pink Range Variations
-- Based on EMA Perfumes Pink Range product data
-- This script adds all the scent variations for the Ladies Pink Range perfume

-- Get the product ID for Pink Range and insert variations
WITH pink_range_product AS (
  SELECT id FROM products WHERE sku = 'EMA-PERF-PINK-003' LIMIT 1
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
  pink_range_product.id,
  variation_data.variation_code,
  variation_data.variation_name,
  variation_data.description,
  variation_data.inspired_by,
  variation_data.price,
  variation_data.stock,
  variation_data.is_available
FROM pink_range_product,
(
  VALUES 
    ('AN', 'Angel Mystery', 'A mysterious and captivating fragrance with otherworldly charm and celestial beauty.', 'Inspired by Angel Thierry Mugler', 55.00, 120, true),
    ('BD', 'Be Delicious', 'A fresh and crisp fragrance that captures the essence of a juicy green apple.', 'Inspired by Be Delicious DKNY', 55.00, 140, true),
    ('BI', 'Black Opium', 'A dark and addictive fragrance with coffee and vanilla notes that captivate the senses.', 'Inspired by Black Opium Y.S.L', 55.00, 110, true),
    ('BR', 'Baccarat Rouge', 'A luxurious and sophisticated fragrance with crystal-clear elegance and warmth.', 'Inspired by Baccarat Rouge', 55.00, 95, true),
    ('BU', 'Burberry Her', 'A modern and confident fragrance that embodies the spirit of London and feminine strength.', 'Inspired by Burberry For Her', 55.00, 125, true),
    ('CM', 'Coco Mademoiselle', 'A timeless and elegant fragrance that represents Parisian chic and sophistication.', 'Inspired by Coco Mamoiselle Chanel', 55.00, 150, true),
    ('DK', 'DKNY Classic', 'An urban and modern fragrance that captures the energy and spirit of New York City.', 'Inspired by DKNY', 55.00, 130, true),
    ('DL', 'Light Blue', 'A fresh and Mediterranean fragrance that evokes the beauty of Italian summers.', 'Inspired by Dolce & Gabanna Light Blue', 55.00, 145, true),
    ('EL', 'Good Girl', 'A bold and empowering fragrance that celebrates the duality of modern femininity.', 'Inspired by Good Girl Carolina Herrera', 55.00, 115, true),
    ('ES', 'Girl of Now', 'A contemporary and vibrant fragrance that captures the essence of the modern woman.', 'Inspired by Girl of Now Ellie Saab', 55.00, 135, true),
    ('FA', 'Fantasy', 'A whimsical and dreamy fragrance that transports you to a world of imagination.', 'Inspired by Fantasy Britney Spears', 55.00, 125, true),
    ('FB', 'Flowerbomb', 'An explosive floral fragrance that blooms with intense beauty and feminine power.', 'Inspired by Flowerbomb', 55.00, 140, true),
    ('FM', 'Fame', 'A glamorous and captivating fragrance that embodies stardom and magnetic allure.', 'Inspired by Fame Paco Rabanne', 55.00, 105, true),
    ('GG', 'Wanted Girl', 'A rebellious and free-spirited fragrance for the woman who knows what she wants.', 'Inspired by Wanted Girl Azzaro', 55.00, 120, true),
    ('HP', 'Hypnotic Poison', 'A mesmerizing and intoxicating fragrance with mysterious and seductive qualities.', 'Inspired by Hypnotic Poison Dior', 55.00, 100, true),
    ('HT', 'Heat', 'A passionate and fiery fragrance that ignites the senses with warmth and intensity.', 'Inspired by Heat Beyonce', 55.00, 130, true),
    ('IS', 'Si', 'An elegant and sophisticated fragrance that embodies modern femininity with Italian flair.', 'Inspired by Si Giorgio Armani', 55.00, 135, true),
    ('LT', 'La Nuit Tresor', 'A romantic and enchanting night fragrance that captures the magic of love.', 'Inspired by La Nuit Tresor Lancome', 55.00, 110, true),
    ('LV', 'La Vie Est Belle', 'A joyful and optimistic fragrance that celebrates the beauty of life.', 'Inspired by La Vie Est Belle', 55.00, 155, true),
    ('MA', 'Boss Magnetic', 'A magnetic and powerful fragrance that attracts with confidence and strength.', 'Inspired by Boss Magnetic', 55.00, 115, true),
    ('ML', 'Lady Million', 'A luxurious and opulent fragrance that embodies wealth, glamour, and success.', 'Inspired by Lady Million Paco Rabanne', 55.00, 125, true),
    ('OL', 'Olympia', 'A victorious and triumphant fragrance that celebrates achievement and glory.', 'Inspired by Olympia Paco Rabanne', 55.00, 120, true),
    ('P', 'Poison', 'A mysterious and dangerous fragrance with an intoxicating and forbidden allure.', 'Inspired by Poison Dior', 55.00, 105, true),
    ('SC', 'Scandal', 'A scandalous and provocative fragrance that breaks all the rules with bold confidence.', 'Inspired by Scandal J.P.G', 55.00, 110, true),
    ('TG', 'Tommy Girl', 'A fresh and all-American fragrance that embodies youthful spirit and freedom.', 'Inspired by Tommy Girl Tommy Hilfiger', 55.00, 140, true),
    ('TS', 'Taj Sunset', 'An exotic and mystical fragrance that captures the beauty of an Indian sunset.', 'Inspired by Taj Sunset', 55.00, 100, true),
    ('VE', 'Versace Eros Femme', 'A passionate and seductive fragrance that embodies the power of love and desire.', 'Inspired by Versace Eros Femme', 55.00, 130, true)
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
WHERE p.sku = 'EMA-PERF-PINK-003'
ORDER BY pv.variation_code;

-- Summary
SELECT 
    p.name as product_name,
    COUNT(pv.id) as total_variations,
    AVG(pv.price) as average_price,
    SUM(pv.stock) as total_stock
FROM products p
LEFT JOIN product_variations pv ON p.id = pv.product_id
WHERE p.sku = 'EMA-PERF-PINK-003'
GROUP BY p.id, p.name;