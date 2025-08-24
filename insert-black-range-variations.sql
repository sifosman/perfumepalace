-- Insert Black Range Perfume Variations
-- This script adds all the scent variations for the Men's Black Range perfume

-- Get the product ID for Black Range and insert variations
WITH black_range_product AS (
  SELECT id FROM products WHERE sku = 'EMA-PERF-BLACK-001' LIMIT 1
)
INSERT INTO product_variations (
  product_id,
  variation_name,
  variation_code,
  inspired_by,
  description,
  price,
  stock,
  is_available
)
SELECT 
  black_range_product.id,
  variation_data.variation_name,
  variation_data.variation_code,
  variation_data.inspired_by,
  variation_data.description,
  variation_data.price,
  variation_data.stock,
  variation_data.is_available
FROM black_range_product,
(
  VALUES 
    ('A – Inspired by Aramis', 'A', 'Aramis', 'Classic masculine fragrance with woody and spicy notes', 55.00, 25, true),
    ('AB – Inspired by Amen Thierry Mugler', 'AB', 'Amen Thierry Mugler', 'Bold and powerful scent with coffee and patchouli notes', 55.00, 20, true),
    ('AC – Inspired by Armani Code', 'AC', 'Armani Code', 'Sophisticated blend of citrus, olive blossom and wood', 55.00, 30, true),
    ('B – Inspired by Boss Hugo Boss', 'B', 'Boss Hugo Boss', 'Fresh and energetic with apple and cinnamon notes', 55.00, 22, true),
    ('BO – Inspired by Boss Orange Hugo Boss', 'BO', 'Boss Orange Hugo Boss', 'Vibrant citrus fragrance with vanilla and sandalwood', 55.00, 18, true),
    ('BR-M – Inspired by Baccarat Rouge', 'BR-M', 'Baccarat Rouge', 'Luxurious and intense with saffron and cedar notes', 55.00, 15, true),
    ('BX – Inspired by Black XS Paco Rabanne', 'BX', 'Black XS Paco Rabanne', 'Dark and mysterious with lemon and rose notes', 55.00, 20, true),
    ('D – Inspired by Dunhill Desire Red', 'D', 'Dunhill Desire Red', 'Passionate and warm with apple and orange notes', 55.00, 25, true),
    ('DE – Inspired by Diesel', 'DE', 'Diesel', 'Modern and edgy with lavender and vanilla', 55.00, 28, true),
    ('DO – Inspired by Diesel Only the Brave', 'DO', 'Diesel Only the Brave', 'Bold and confident with lemon and cedar', 55.00, 23, true),
    ('HR – Inspired by Hugo Boss Red', 'HR', 'Hugo Boss Red', 'Energetic and fresh with grapefruit and ginger', 55.00, 26, true),
    ('JG – Inspired by Jean Paul Gaultier', 'JG', 'Jean Paul Gaultier', 'Iconic and masculine with lavender and vanilla', 55.00, 21, true),
    ('MG – Inspired by One Million Paco Rabanne', 'MG', 'One Million Paco Rabanne', 'Luxurious and seductive with cinnamon and leather', 55.00, 19, true),
    ('NO – Inspired by Ombre Nomade Louis Vuitton', 'NO', 'Ombre Nomade Louis Vuitton', 'Exotic and rich with oud and rose notes', 55.00, 12, true),
    ('OB – Inspired by Black Oud Montale', 'OB', 'Black Oud Montale', 'Deep and intense with black oud and patchouli', 55.00, 14, true),
    ('OM – Inspired by Oud Satin Mood', 'OM', 'Oud Satin Mood', 'Elegant and smooth with oud and vanilla', 55.00, 16, true),
    ('OW – Inspired by Oud Wood Tom Ford', 'OW', 'Oud Wood Tom Ford', 'Sophisticated and warm with oud and sandalwood', 55.00, 13, true),
    ('SH – Inspired by J.P.G Scandal For Him', 'SH', 'J.P.G Scandal For Him', 'Provocative and fresh with clary sage and tonka bean', 55.00, 24, true),
    ('SS – Inspired by Silver Scent', 'SS', 'Silver Scent', 'Clean and fresh with citrus and musk notes', 55.00, 27, true),
    ('TF – Inspired by Tom Ford Noir', 'TF', 'Tom Ford Noir', 'Dark and sophisticated with bergamot and black pepper', 55.00, 17, true),
    ('TL – Inspired by Ted Lapidus', 'TL', 'Ted Lapidus', 'Classic and timeless with lavender and sandalwood', 55.00, 22, true),
    ('VP – Inspired by 212 VIP Carolina Herrera', 'VP', '212 VIP Carolina Herrera', 'Party-ready with lime and ginger notes', 55.00, 20, true),
    ('WA – Inspired by Wanted Azzaro', 'WA', 'Wanted Azzaro', 'Bold and charismatic with lemon and tonka bean', 55.00, 25, true),
    ('WO-M – Inspired by White Oud Montale', 'WO-M', 'White Oud Montale', 'Pure and elegant with white oud and rose', 55.00, 15, true)
) AS variation_data(variation_name, variation_code, inspired_by, description, price, stock, is_available)
ON CONFLICT (product_id, variation_code) DO UPDATE SET
  variation_name = EXCLUDED.variation_name,
  inspired_by = EXCLUDED.inspired_by,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  stock = EXCLUDED.stock,
  is_available = EXCLUDED.is_available,
  updated_at = NOW();

-- Verify the variations were inserted
SELECT 
  p.name as product_name,
  pv.variation_code,
  pv.variation_name,
  pv.inspired_by,
  pv.price,
  pv.stock
FROM product_variations pv
JOIN products p ON pv.product_id = p.id
WHERE p.sku = 'EMA-PERF-BLACK-001'
ORDER BY pv.variation_code;